// AuthTokenKey - Object + as const

// PkceFlowKey - Object + as const
export const PkceFlowKey = {
  CodeVerifier: 'CODE_VERIFIER',
} as const;

export type PkceFlowKey = (typeof PkceFlowKey)[keyof typeof PkceFlowKey];
