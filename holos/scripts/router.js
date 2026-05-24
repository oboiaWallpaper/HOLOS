/* ============================================================
   HOLOS — Router
   Maps URL hash to screens. Handles back/forward, transitions.
   Every screen registers itself: Router.register(path, renderFn).
   Navigate: Router.go('/shopkeeper/add/category')
   ============================================================ */

const Router = (() => {
  const routes = {};
  let currentPath = null;
  let mountEl = null;

  function register(path, renderFn) {
    routes[path] = renderFn;
    log('Router', `registered ${path}`);
  }

  function go(path) {
    if (path === currentPath) {
      log('Router', `already on ${path}, skipping`, 'warn');
      return;
    }
    log('Router', `navigate ${currentPath || 'init'} → ${path}`);
    window.location.hash = path;
  }

  function back() {
    log('Router', `back`);
    window.history.back();
  }

  function resolve() {
    const path = window.location.hash.slice(1) || '/';
    const handler = routes[path] || routes['*'];
    if (!handler) {
      log('Router', `no handler for ${path}`, 'error');
      return;
    }
    currentPath = path;
    if (mountEl) {
      // Render with transition
      mountEl.style.opacity = '0';
      setTimeout(() => {
        mountEl.innerHTML = '';
        const result = handler();
        if (typeof result === 'string') {
          mountEl.innerHTML = result;
        } else if (result instanceof HTMLElement) {
          mountEl.appendChild(result);
        }
        mountEl.style.opacity = '1';
        // Fire mount event so screens can attach listeners
        window.dispatchEvent(new CustomEvent('screen:mounted', { detail: { path } }));
      }, 120);
    }
  }

  function init(el) {
    mountEl = el;
    window.addEventListener('hashchange', resolve);
    resolve();
    log('Router', 'initialized');
  }

  return { register, go, back, init, get current() { return currentPath; } };
})();

window.Router = Router;
