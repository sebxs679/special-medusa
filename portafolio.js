// Solo muestra contenido confirmado en contenido.js. No crea resultados ni permisos.
(() => {
  const data = window.contenidoPortafolio || {};
  document.querySelectorAll('[data-field]').forEach(el => {
    const value = data.textos?.[el.dataset.field];
    if (typeof value === 'string' && value.trim()) {
      el.textContent = value; el.classList.replace('p-pending', 'p-filled');
    }
  });
  document.querySelectorAll('[data-media]').forEach(box => {
    const item = data.medios?.[box.dataset.media];
    if (!item || item.autorizado !== true || !item.archivo?.trim() || !item.descripcion?.trim()) return;
    const path = item.archivo.trim();
    if (/^(?!https?:)[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith('//')) return;
    let node;
    if (item.tipo === 'image') { node = document.createElement('img'); node.alt = item.descripcion; node.loading = 'lazy'; node.src = path; }
    else if (item.tipo === 'video') { node = document.createElement('video'); node.controls = true; node.preload = 'metadata'; node.src = path; node.setAttribute('aria-label', item.descripcion); }
    else if (item.tipo === 'link') { node = document.createElement('a'); node.textContent = 'Consultar evidencia ↗'; node.href = path; node.target = '_blank'; node.rel = 'noopener'; node.className = 'button ghost p-media-link'; }
    else return;
    const pending = box.querySelector('.p-empty');
    if (item.tipo !== 'link') node.addEventListener('error', () => { node.remove(); pending.hidden = false; pending.querySelector('p').textContent = 'No fue posible cargar el archivo. Revisar la ruta y el permiso de acceso.'; });
    pending.hidden = true; box.insertBefore(node, pending);
    box.querySelector('figcaption').textContent = item.descripcion;
  });
})();
