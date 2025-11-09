import { SQSClient, SendMessageCommand } from "@aws-sdk/client-sqs";
import { ECommandType } from "./types.mjs";

export async function ingestHandler(event) {
  const body = JSON.parse(event.body);
  const method = event.requestContext.http.method;

  if (method !== "POST") {
    console.info(`Unsupported method: ${method}`);

    return {
      statusCode: 405,
      body: "Method Not Allowed",
    };
  }

  const command = getCommandFromMessage(body);
  if (
    [ECommandType.UNSUPPORTED_MESSAGE_TYPE, ECommandType.UNKNOWN].includes(
      command.type
    )
  ) {
    console.info(`Ignoring command type: ${command.type}`);

    return {
      statusCode: 200,
      body: "Ignored",
    };
  }

  await sendCommandToPool(command);

  return {
    statusCode: 200,
    body: JSON.stringify({ command }),
  };
}

function getCommandFromMessage(body) {
  const from =
    body.entry?.[0]?.changes?.[0]?.value?.messages?.[0]?.from || "UNKNOWN_USER";

  const message = body.entry?.[0]?.changes?.[0]?.value?.messages?.[0];
  if (message?.type !== "text") {
    return {
      type: ECommandType.UNSUPPORTED_MESSAGE_TYPE,
      from,
    };
  }

  // TODO: Usar IA para identificar os comandos
  const text = String(message.text?.body || "").toLowerCase();
  if (text.includes("ping")) {
    return {
      type: ECommandType.PING,
      from,
    };
  }

  if (text.includes("hello")) {
    return {
      type: ECommandType.HELLO,
      from,
    };
  }

  return {
    type: ECommandType.UNKNOWN,
    from,
  };
}

async function sendCommandToPool(command) {
  const sqsClient = new SQSClient({ region: process.env.AWS_REGION });
  const sendMessageCommand = new SendMessageCommand({
    QueueUrl: process.env.AWS_SQS_URL,
    MessageBody: JSON.stringify(command),
  });
  await sqsClient.send(sendMessageCommand);
}
