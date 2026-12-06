import 'dotenv/config';
import { createContactApp } from './src/app.js';
import { createEnvMailer } from './src/contactService.js';

const PORT = Number(process.env.PORT || 5000);
const app = createContactApp();

let mailerStatus = 'not configured (create backend/.env from backend/.env.example)';
try {
  const configured = createEnvMailer();
  mailerStatus = `${configured.provider} configured`;
} catch {
  // Keep status informational only; per-request errors still handle unconfigured env cleanly
}

app.listen(PORT, () => {
  console.log(`Portfolio contact API listening on http://127.0.0.1:${PORT}`);
  console.log(`[contact] Email transport: ${mailerStatus}`);
});
