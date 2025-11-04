import { GoogleAuth } from "google-auth-library";
import serviceAccount from "./tracking-app-yvqr-cc484a9251ee.json"; // file JSON bạn tải về

const PROJECT_ID = serviceAccount.project_id;

export async function getDialogflowAccessToken() {
  const auth = new GoogleAuth({
    credentials: serviceAccount,
    scopes: ["https://www.googleapis.com/auth/cloud-platform"],
  });

  const client = await auth.getClient();
  const tokenResponse = await client.getAccessToken();
  return tokenResponse.token; // DIALOGFLOW_TOKEN
}

export { PROJECT_ID };
