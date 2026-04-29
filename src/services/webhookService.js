import { postWithCorsFallback } from './apiClient';
import { logError } from '../utils/logger';

const PRODUCT_WEBHOOK =
  '/api/webhooks/webhook-606a8970-3e37-4f7c-89c8-6373f1c79b9a/data';

const EMAIL_WEBHOOK =
  '/api/webhooks/webhook-7b6a09e9-8ddc-4345-a0e0-a14df73e885f/mail';

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * ✅ ENVOI PRODUIT (SANS EMAIL AUTOMATIQUE)
 */
export async function sendNewProduct(data, retries = 1) {
  try {
    const payload = {
      product_id: data.product_id,
      product_name: data.product_name,
      category: data.category,
      current_stock: Number(data.current_stock),
      safety_stock: Number(data.safety_stock),
      average_daily_sales: Number(data.average_daily_sales),
      lead_time_days: Number(data.lead_time_days),
      last_inventory_date: data.last_inventory_date,
    };

    // ❌ SUPPRIMÉ : envoi automatique d'email
    // 👉 maintenant le produit n'envoie PLUS d'email

    return await postWithCorsFallback(PRODUCT_WEBHOOK, payload);

  } catch (error) {
    if (retries > 0) {
      await wait(500);
      return sendNewProduct(data, retries - 1);
    }
    logError('webhook.product.add', error, data);
    throw error;
  }
}

/**
 * ✅ ENVOI ALERTE PRODUIT (inchangé)
 */
export async function sendProduct(data, retries = 1) {
  try {
    const payload = {
      event: 'product.reorder',
      source: 'alerto-frontend',
      created_at: new Date().toISOString(),
      data,
    };

    return await postWithCorsFallback(PRODUCT_WEBHOOK, payload);

  } catch (error) {
    if (retries > 0) {
      await wait(500);
      return sendProduct(data, retries - 1);
    }
    logError('webhook.product', error, data);
    throw error;
  }
}

/**
 * ✅ ENVOI EMAIL FOURNISSEUR (SEUL)
 */
export async function sendSupplierEmail(email, retries = 1) {
  try {
    const payload = {
      supplier_email: email, // ✅ UNIQUEMENT l'email
    };

    return await postWithCorsFallback(EMAIL_WEBHOOK, payload);

  } catch (error) {
    if (retries > 0) {
      await wait(500);
      return sendSupplierEmail(email, retries - 1);
    }
    logError('webhook.email', error, { email });
    throw error;
  }
}