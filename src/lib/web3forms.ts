const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || '8b61988b-d8e3-414b-a843-5ea273292bb5';

export interface Web3FormsResult {
  ok: boolean;
  success: boolean;
  message?: string;
  data?: unknown;
}

/**
 * Submit a form to Web3Forms using multipart FormData.
 *
 * Web3Forms rejects the JSON preflight (OPTIONS) request that browsers send for
 * `application/json` POSTs, so a plain object is converted to FormData here to
 * keep the request a CORS "simple request" and make delivery reliable.
 */
export async function submitWeb3Form(
  payload: Record<string, unknown>
): Promise<Web3FormsResult> {
  const body = new FormData();
  const fields: Record<string, unknown> = {
    access_key: WEB3FORMS_ACCESS_KEY,
    ...payload,
  };

  for (const [key, value] of Object.entries(fields)) {
    if (value === undefined || value === null) continue;
    body.append(key, typeof value === 'string' ? value : String(value));
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    body,
  });

  const data = (await response.json().catch(() => null)) as
    | { success?: boolean; message?: string }
    | null;

  return {
    ok: response.ok,
    success: data?.success === true,
    message: data?.message,
    data,
  };
}
