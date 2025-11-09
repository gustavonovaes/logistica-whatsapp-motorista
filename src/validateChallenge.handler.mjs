export function validateChallengeHandler(event) {
  const {
    "hub.mode": mode,
    "hub.challenge": challenge,
    "hub.verify_token": verifyToken,
  } = event.queryStringParameters;

  console.info(
    `Checking webhook verification... ${JSON.stringify({
      mode,
      challenge,
      verifyToken,
    })}`
  );

  if (
    mode !== "subscribe" ||
    process.env.WHATSAPP_BUSINESS_API_VERIFY_TOKEN_SECRET !== verifyToken
  ) {
    console.warn(
      `Webhook verification failed. ${JSON.stringify({ mode, token })}`
    );

    return {
      statusCode: 403,
      body: "Forbidden",
    };
  }

  console.info(`Webhook verified successfully.`);

  return {
    statusCode: 200,
    body: challenge,
  };
}
