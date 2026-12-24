import type { Nexo } from "./types";

declare global {
    interface Window {
        nexo: Nexo;
    }
}

export {};
