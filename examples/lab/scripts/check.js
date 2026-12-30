// Load the classic script separately to isolate path and MIME errors.
window.fileBoxClassic = { loaded: true, path: new URL(document.currentScript.src).pathname };
