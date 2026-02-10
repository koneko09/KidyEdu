export const env = {
  apiUrl: import.meta.env.VITE_API_URL || "https://localhost:7070/api/v1",
  wso2RedirectUri:
    import.meta.env.VITE_REDIRECT_URI_WSO2 || "http://localhost:3000",
  wso2ClientId:
    import.meta.env.VITE_CLIENT_ID || "UfjBdYEkk62I_Y3jfp6jdlABDpsa",
  wso2BaseUrl:
    import.meta.env.VITE_BASE_ADDRESS_WSO2 || "https://dmdc-auth.mae.gov.vn",
  wso2LoginPath: import.meta.env.VITE_ADDRESS_LOGIN || "oauth2/authorize",
  wso2LogoutPath: import.meta.env.VITE_ADDRESS_LOGOUT || "oidc/logout",
} as const;
