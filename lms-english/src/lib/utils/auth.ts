import { wso2Params } from '../constants';

export function generateCodeVerifier(length = 64): string {
  const validChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~';
  const array = new Uint8Array(length);
  globalThis.crypto.getRandomValues(array);

  return Array.from(array)
    .map((x) => validChars[x % validChars.length])
    .join('');
}

export async function generateCodeChallenge(
  codeVerifier: string,
  method: 'S256' | 'plain' = 'S256'
): Promise<string> {
  if (method === 'plain') return codeVerifier;

  const encoder = new TextEncoder();
  const data = encoder.encode(codeVerifier);
  const hashBuffer = await globalThis.crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  const hashBase64 = btoa(String.fromCharCode(...hashArray));
  // Base64 URL encode
  return hashBase64.replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}

export async function generatePkcePair(length = 64) {
  const codeVerifier = generateCodeVerifier(length);
  const codeChallengeMethod = 'S256';
  const codeChallenge = await generateCodeChallenge(codeVerifier, codeChallengeMethod);
  return { codeVerifier, codeChallenge, codeChallengeMethod };
}

function getRedirectUri(action: 'login' | 'logout') {
  return `${wso2Params.wso2RedirectUri}/${action}`;
}

export function buildLoginAddress(params: string) {
  return `${wso2Params.wso2BaseUrl}/${wso2Params.wso2LoginPath}?${params}`;
}

export function buildLogoutAddress(params: string) {
  return `${wso2Params.wso2BaseUrl}/${wso2Params.wso2LogoutPath}?${params}`;
}

export function createLoginParams(codeChallenge: string, codeChallengeMethod: string) {
  return new URLSearchParams({
    response_type: 'code',
    client_id: wso2Params.wso2ClientId,
    redirect_uri: getRedirectUri('login'),
    scope: 'openid profile offline_access',
    code_challenge: codeChallenge,
    code_challenge_method: codeChallengeMethod,
  }).toString();
}

export function createLogoutParams() {
  return new URLSearchParams({
    client_id: wso2Params.wso2ClientId,
    post_logout_redirect_uri: getRedirectUri('logout'),
  }).toString();
}
