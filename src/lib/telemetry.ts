/**
 * Privacy-friendly error reporting hook.
 * Logs structured details in development and optionally posts JSON payloads
 * to VITE_ERROR_ENDPOINT (e.g. a GlitchTip/Sentry relay or custom webhook)
 * in production with no cookies or PII.
 */

interface ErrorPayload {
  context: string;
  message: string;
  path: string;
  timestamp: string;
}

const endpoint = import.meta.env.VITE_ERROR_ENDPOINT as string | undefined;

export function reportError(context: string, error: unknown): void {
  const message =
    error instanceof Error
      ? error.message
      : typeof error === 'string'
        ? error
        : 'Unknown error';

  if (import.meta.env.DEV) {
    console.warn(`[LazyDev:${context}]`, error);
  }

  if (!endpoint || typeof window === 'undefined') return;

  const payload: ErrorPayload = {
    context,
    message: message.slice(0, 500),
    path: window.location.pathname,
    timestamp: new Date().toISOString(),
  };

  try {
    const body = JSON.stringify(payload);
    if (navigator.sendBeacon) {
      navigator.sendBeacon(endpoint, new Blob([body], { type: 'application/json' }));
    } else {
      void fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
        keepalive: true,
      });
    }
  } catch {
    // Telemetry must never throw into application code.
  }
}
