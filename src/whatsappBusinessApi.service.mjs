export async function sendWhatsAppTextMessage(to, message) {
  return sendRequest("/messages", {
    messaging_product: "whatsapp",
    to,
    type: "text",
    text: {
      body: message,
    },
  });
}

async function sendRequest(endpoint, body) {
  const phoneNumberId = process.env.WHATSAPP_BUSINESS_API_PHONE_NUMBER_ID;
  const accessToken = process.env.WHATSAPP_BUSINESS_API_ACCESS_TOKEN;
  if (!phoneNumberId || !accessToken) {
    throw new Error(
      "[sendRequest]: Missing WhatsApp Business API configuration"
    );
  }

  const response = await fetch(
    `https://graph.facebook.com/v22.0/${phoneNumberId}${endpoint}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`[sendWhatsAppTextMessage]: ${errorText}`);
  }

  const data = await response.json();
  return data;
}
