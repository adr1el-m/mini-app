/// <reference types="vite/client" />

declare global {
  interface ImportMetaEnv {
    readonly VITE_WALLET_CONNECT_PROJECT_ID?: string
    readonly VITE_BASE_RPC_URL?: string
  }
  interface ImportMeta {
    readonly env: ImportMetaEnv
  }
}

export {}


