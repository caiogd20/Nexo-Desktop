async function gVersion() {
    const version = await window.nexo.getVersion();
    const versionElement = document.getElementById("version");
    if (versionElement) {
        versionElement.textContent = version;
    }
}
gVersion();
