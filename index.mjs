import "dotenv/config";

import { validateChallengeHandler } from "./src/validateChallenge.handler.mjs";
import { ingestHandler } from "./src/ingest.handler.mjs";
import { consumerHandler } from "./src/consumer.handler.mjs";

import { loadSecrets } from "./src/common.mjs";

export const handler = async (event) => {
  console.log({ event });

  // await loadSecrets(process.env.AWS_SECRETS_MANAGER_ID);

  if (event.Records) {
    return consumerHandler(event);
  }

  if (event.requestContext?.http?.method === "GET") {
    return validateChallengeHandler(event);
  } else if (event.requestContext?.http?.method === "POST") {
    return ingestHandler(event);
  } else {
    console.warn(`Unsupported event`);
    return {
      statusCode: 400,
      body: "Bad Request",
    };
  }
};
