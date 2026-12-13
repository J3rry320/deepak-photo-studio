/**
 * Typed Public API Client
 * Provides timeout-safe fetch handling, structured HTTP/validation error parsing,
 * and consistent response envelopes for public client interactions.
 */

export interface PublicApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  referenceId?: string;
  message?: string;
  error?: string;
  fieldErrors?: Record<string, string>;
  status?: number;
  isRateLimited?: boolean;
  isNetworkError?: boolean;
}

export interface InquirySubmissionPayload {
  names: string;
  email: string;
  phone: string;
  weddingDate?: string;
  weddingEndDate?: string;
  flexibleDateLabel?: string;
  location: string;
  venue?: string;
  services: string | string[];
  selectedTier?: string;
  ceremonies?: string[];
  celebrationSide?: string;
  estimatedGuests?: number;
  addOns?: string[];
  notes?: string;
}

const DEFAULT_TIMEOUT_MS = 15_000;

async function publicRequest<T>(
  endpoint: string,
  options: RequestInit = {},
  timeoutMs: number = DEFAULT_TIMEOUT_MS
): Promise<PublicApiResponse<T>> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetch(endpoint, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      signal: controller.signal,
    });

    const parsed = (await res.json().catch(() => ({}))) as PublicApiResponse<T>;

    if (!res.ok) {
      return {
        ...parsed,
        success: false,
        status: res.status,
        isRateLimited: res.status === 429,
        error:
          parsed.error ||
          (res.status === 429
            ? 'Too many requests in a short window. Please wait a moment or message us directly on WhatsApp.'
            : `Request could not be completed (HTTP ${res.status}).`),
      };
    }

    return {
      ...parsed,
      success: parsed.success !== false,
      status: res.status,
    };
  } catch (err) {
    const isAbort = err instanceof DOMException && err.name === 'AbortError';
    return {
      success: false,
      isNetworkError: true,
      error: isAbort
        ? 'The request timed out due to a slow connection. Please try again or use instant WhatsApp.'
        : 'Network connection unavailable. Please check your internet or chat with us on WhatsApp.',
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

export const publicApiClient = {
  inquiries: {
    submit: (payload: InquirySubmissionPayload) =>
      publicRequest<{ referenceId?: string }>('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify(payload),
      }),
  },
};
