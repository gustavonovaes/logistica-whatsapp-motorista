import {
  SecretsManagerClient,
  GetSecretValueCommand,
} from "@aws-sdk/client-secrets-manager";

export async function loadSecrets(secretId) {
  const client = new SecretsManagerClient();
  const data = await client.send(
    new GetSecretValueCommand({ SecretId: secretId })
  );

  const values = JSON.parse(data.SecretString);
  for (const key of Object.keys(values)) {
    if (!process.env[key]) {
      process.env[key] = values[key];
    }
  }
}
