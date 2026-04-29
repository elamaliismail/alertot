export function logEvent(scope, message, payload = {}) {
  console.info(`[ALERTO:${scope}] ${message}`, payload);
}

export function logError(scope, error, payload = {}) {
  console.error(`[ALERTO:${scope}]`, {
    message: error?.message ?? 'Unknown error',
    status: error?.response?.status,
    payload,
  });
}
