# LMS English - WSO2 Authentication Setup

## Các file đã tạo

### 1. Environment Configuration

- **`.env.example`** - Tệp cấu hình mẫu cho biến môi trường WSO2

### 2. Configuration Files

- **`tailwind.config.js`** - Cấu hình Tailwind CSS
- **`postcss.config.js`** - Cấu hình PostCSS
- **`vite.config.ts`** - Cấu hình Vite (thêm alias @)
- **`tsconfig.app.json`** - Cấu hình TypeScript (thêm paths alias)

### 3. Auth Service Files (`src/lib/`)

- **`env.ts`** - Khởi tạo biến môi trường từ .env
- **`api-client.ts`** - Axios client với interceptors cho JWT token
- **`enums/auth.ts`** - AuthTokenKey và PkceFlowKey enums
- **`helpers/auth-helper.ts`** - PKCE flow helpers (generatePkcePair, buildLoginAddress, v.v.)
- **`services/auth.ts`** - Auth API service (login, refreshToken, logout, getCurrentUser)
- **`store/auth-store.ts`** - Zustand auth store để quản lý user state

### 4. Auth Pages (`src/pages/auth/`)

- **`LoginPage.tsx`** - Đăng nhập qua WSO2 (PKCE flow)
- **`LoginCallbackHandler.tsx`** - Xử lý callback sau khi WSO2 đăng nhập
- **`LogoutHandler.tsx`** - Xử lý đăng xuất

### 5. Admin Pages (Refactored với Tailwind)

- **`src/pages/admin/StudentsPage.tsx`** - Quản lý học viên
- **`src/pages/admin/SettingsPage.tsx`** - Cài đặt hệ thống
- **`src/pages/admin/TeachersPage.tsx`** - Quản lý giáo viên
- **`src/pages/admin/Dashboard.tsx`** - Admin dashboard (với recharts)

### 6. Updates

- **`src/routes/index.tsx`** - Thêm routes cho login callback (/en/login) và logout (/en/logout)
- **`src/layouts/AdminLayout/index.tsx`** - Cập nhật để sử dụng useAuthStore

## Cấu hình WSO2

### Biến môi trường (.env)

```env
VITE_API_URL=https://localhost:7070/api/v1
VITE_REDIRECT_URI_WSO2=http://localhost:3000
VITE_CLIENT_ID=UfjBdYEkk62I_Y3jfp6jdlABDpsa
VITE_BASE_ADDRESS_WSO2=https://dmdc-auth.mae.gov.vn
VITE_ADDRESS_LOGIN=oauth2/authorize
VITE_ADDRESS_LOGOUT=oidc/logout
```

### PKCE Flow

Ứng dụng sử dụng PKCE (Proof Key for Code Exchange) flow:

1. Người dùng click "Đăng nhập với WSO2"
2. Tạo code_challenge từ code_verifier
3. Redirect tới WSO2 authorization endpoint
4. WSO2 redirect lại với authorization code
5. Trao đổi code với access_token (sử dụng code_verifier)

### Token Management

- **Access Token**: Lưu trong state + cookie (expires: 1 day)
- **Refresh Token**: Lưu trong state + cookie (expires: 7 days)
- **Interceptor**: Tự động refresh token khi nhận 401

## Tailwind CSS Integration

- **Global CSS**: `src/index.css` - Thêm @tailwind directives
- **Classes**: Sử dụng Tailwind utility classes thay vì inline styles
- **Dynamic Classes**: Khi cần class động, sử dụng template literals hoặc classnames package

### Ví dụ Refactoring:

```tsx
// Before
<div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>

// After
<div className="flex justify-between mb-6">
```

## Setup Instructions

1. **Cài dependencies**:

   ```bash
   npm install
   npm install zustand js-cookie @types/js-cookie
   ```

2. **Tạo `.env` file**:

   ```bash
   cp .env.example .env
   # Cập nhật giá trị WSO2 credentials
   ```

3. **Chạy dev server**:

   ```bash
   npm run dev
   ```

4. **Build**:
   ```bash
   npm run build
   ```

## API Endpoints Structure

Endpoints được quản lý tại `src/services/endpoints.ts`:

```typescript
export const ENDPOINTS = {
  AUTH: { LOGIN, REFRESH, LOGOUT, CURRENT_USER },
  USERS: { LIST, GET, CREATE, UPDATE, DELETE },
  COURSES: { LIST, GET, CREATE, UPDATE, DELETE },
  // ...
};
```

## File cấu trúc

```
src/
├── lib/
│   ├── api-client.ts         # Axios instance
│   ├── env.ts                # Env variables
│   ├── enums/
│   │   └── auth.ts
│   ├── helpers/
│   │   └── auth-helper.ts    # PKCE helpers
│   ├── services/
│   │   ├── index.ts
│   │   └── auth.ts           # Auth API
│   └── store/
│       └── auth-store.ts     # Zustand store
├── pages/
│   ├── auth/                 # Auth pages
│   │   ├── LoginPage.tsx
│   │   ├── LoginCallbackHandler.tsx
│   │   └── LogoutHandler.tsx
│   ├── admin/                # Admin pages
│   ├── user/                 # User pages
│   └── guest/                # Guest pages
└── routes/
    └── index.tsx             # Router config
```

## Ghi chú

- Recharts được khôi phục trong admin dashboard
- Tailwind CSS cấu hình và sử dụng cho các components
- Alias `@` được cấu hình cho vite và TypeScript
- PKCE flow được sử dụng để bảo mật OAuth
- Token được lưu trong cookies và state store
