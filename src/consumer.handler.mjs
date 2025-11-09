import { ECommandType } from "./types.mjs";

import { sendWhatsAppTextMessage } from "./whatsappBusinessApi.service.mjs";

export async function consumerHandler(event) {
  const commands = getCommandsFromRecords(event.Records);
  for (const command of commands) {
    const { type, from } = command;

    switch (type) {
      case ECommandType.HELLO:
        sendWhatsAppTextMessage(from, "world");
        break;

      case ECommandType.PING:
        sendWhatsAppTextMessage(from, "pong");
        break;

      default:
        sendWhatsAppTextMessage(from, "Desculpe, não entendi o comando.");
    }
  }
}

function getCommandsFromRecords(records) {
  const commands = [];
  for (const record of records) {
    const { type, from } = JSON.parse(record.body);
    commands.push({
      type,
      from,
    });
  }

  return commands;
}
