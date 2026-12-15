export interface UrlCodecResult {
  value: string;
  error: string | null;
}

/**
 * Percent-encodes a string per RFC 3986: everything except unreserved characters
 * (A–Z a–z 0–9 - . _ ~) is encoded. encodeURIComponent leaves ! ' ( ) * as-is, so those
 * are encoded here as well.
 */
export function encodeUrlComponent(str: string): UrlCodecResult {
  try {
    const value = encodeURIComponent(str).replace(
      /[!'()*]/g,
      (ch) => '%' + ch.charCodeAt(0).toString(16).toUpperCase()
    );
    return { value, error: null };
  } catch {
    return { value: '', error: 'Encoding failed: the text contains an incomplete Unicode character.' };
  }
}

/** Decodes percent-encoding; "+" is treated as a space, as in HTML form submissions. */
export function decodeUrlComponent(str: string): UrlCodecResult {
  try {
    return { value: decodeURIComponent(str.replace(/\+/g, ' ')), error: null };
  } catch {
    return {
      value: '',
      error: 'Malformed URI component: every "%" must be followed by two hex digits (use %25 for a literal "%").',
    };
  }
}

export function safeUrlEncode(str: string): string {
  const result = encodeUrlComponent(str);
  return result.error ? `Error: ${result.error}` : result.value;
}

export function safeUrlDecode(str: string): string {
  const result = decodeUrlComponent(str);
  return result.error ? `Error: ${result.error}` : result.value;
}
