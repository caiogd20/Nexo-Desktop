import { contextBridge,ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("nexo",{
    getVersion: () =>ipcRenderer.invoke("app:get-version")
})