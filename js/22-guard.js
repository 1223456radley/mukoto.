/* ---------- Keeps casual visitors out of the code ----------
   The right-click menu and the shortcuts for the browser's developer tools are off. This puts people off, it does not lock anything: a browser always receives the code it runs, so nothing secret may ever be written in these files.
   Typing, choosing text, zooming, saving photos in a chat, screen readers and the iPhone's own gestures all keep working. */
document.addEventListener('contextmenu',ev=>{if(!ev.target.closest('input,textarea,[contenteditable],a[href^="http"]'))ev.preventDefault()});
document.addEventListener('keydown',ev=>{const c=ev.code,m=ev.metaKey,k=ev.ctrlKey;if(c==='F12'||k&&ev.shiftKey&&['KeyI','KeyJ','KeyC','KeyK'].includes(c)||m&&ev.altKey&&['KeyI','KeyJ','KeyC','KeyU'].includes(c)||(k&&!ev.altKey||m&&!ev.shiftKey&&!ev.altKey)&&['KeyU','KeyS'].includes(c)){ev.preventDefault();ev.stopPropagation()}},true);
document.addEventListener('dragstart',ev=>{if(ev.target.closest('.logo,#brand'))ev.preventDefault()});
