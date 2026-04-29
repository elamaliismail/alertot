import { postWithCorsFallback } from './apiClient';
import { logError } from '../utils/logger';

const EMAIL_WEBHOOK =
  '/api/webhooks/webhook-7b6a09e9-8ddc-4345-a0e0-a14df73e885f/mail';

export async function sendEmail(email) {
  try {
    // Envoyer au format attendu par Fusion AI
    return await postWithCorsFallback(EMAIL_WEBHOOK, { supplier_email: email });
  } catch (error) {
    logError('webhook.email', error, { email });
    throw error;
  }
}
