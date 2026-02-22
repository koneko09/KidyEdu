// AuthTokenKey - Object + as const
export const AuthTokenKey = {
  AccessToken: 'ACCESS_TOKEN',
  RefreshToken: 'REFRESH_TOKEN',
} as const;

export type AuthTokenKey = (typeof AuthTokenKey)[keyof typeof AuthTokenKey];

// PkceFlowKey - Object + as const
export const PkceFlowKey = {
  CodeVerifier: 'CODE_VERIFIER',
} as const;

export type PkceFlowKey = (typeof PkceFlowKey)[keyof typeof PkceFlowKey];
