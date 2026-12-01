/// <reference types="vite/client" />

interface Window {
  /** Sinaliza ao script inline do index.html que a aplicação montou. */
  __APP_MOUNTED__?: boolean
}
