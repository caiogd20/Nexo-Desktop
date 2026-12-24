import { contextBridge, ipcRenderer } from "electron";
import type { Nexo } from "../shared/types.js";

const nexo: Nexo = {
    getVersion: () => ipcRenderer.invoke("app:get-version"),
};

contextBridge.exposeInMainWorld("nexo", nexo);
