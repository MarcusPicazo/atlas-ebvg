// --- BOOT: pantalla de carga, tiempo límite y errores ---
// Este archivo no depende de ninguna librería externa: se carga antes que los CDN
// para poder mostrar un mensaje de error aunque Three.js, Globe.gl o Lucide no carguen.
(function () {
    const LOAD_TIMEOUT_MS = 20000; // Tiempo máximo para que el atlas quede listo

    const detectLang = () => {
        const nav = (navigator.languages && navigator.languages[0]) || navigator.language || 'es';
        return nav.toLowerCase().startsWith('es') ? 'es' : (nav.toLowerCase().startsWith('en') ? 'en' : 'es');
    };

    const texts = {
        es: {
            title: 'No se pudo cargar el atlas',
            timeout: 'La carga está tardando demasiado. Revisa tu conexión a internet e inténtalo de nuevo.',
            network: 'No pudimos descargar el mapa o los datos. Revisa tu conexión a internet e inténtalo de nuevo.',
            libs: 'No se pudieron cargar los componentes del globo 3D. Revisa tu conexión o desactiva bloqueadores de contenido e inténtalo de nuevo.',
            webgl: 'Tu navegador o dispositivo no pudo mostrar el globo 3D (WebGL). Prueba con otro navegador o actualízalo.',
            retry: 'Reintentar'
        },
        en: {
            title: "The atlas couldn't load",
            timeout: 'Loading is taking too long. Check your internet connection and try again.',
            network: "We couldn't download the map or the data. Check your internet connection and try again.",
            libs: "The 3D globe components couldn't load. Check your connection or disable content blockers and try again.",
            webgl: "Your browser or device couldn't display the 3D globe (WebGL). Try another browser or update it.",
            retry: 'Retry'
        }
    };

    const state = {
        lang: detectLang(),
        ready: false,
        errorKind: null,
        scriptFailed: false,
        retryHandler: null,
        timer: null
    };

    const $ = (id) => document.getElementById(id);

    const render = () => {
        const t = texts[state.lang];
        const box = $('load-error');
        if (!box) return;
        $('load-error-title').textContent = t.title;
        $('load-error-msg').textContent = state.errorKind ? t[state.errorKind] : '';
        $('load-error-retry').textContent = t.retry;
        document.querySelectorAll('[data-error-lang]').forEach(btn => {
            btn.setAttribute('aria-pressed', String(btn.dataset.errorLang === state.lang));
        });
    };

    const startTimer = () => {
        clearTimeout(state.timer);
        state.timer = setTimeout(() => {
            if (!state.ready) AtlasBoot.fail('timeout');
        }, LOAD_TIMEOUT_MS);
    };

    const AtlasBoot = {
        get lang() { return state.lang; },
        LOAD_TIMEOUT_MS,

        // main.js avisa cuando cambia el idioma para traducir también el mensaje de error
        setLang(lang) {
            if (!texts[lang]) return;
            state.lang = lang;
            document.documentElement.lang = lang;
            render();
            if (typeof AtlasBoot.onLangChange === 'function') AtlasBoot.onLangChange(lang);
        },

        // main.js registra cómo reintentar sin recargar la página (p. ej. volver a pedir el GeoJSON)
        setRetryHandler(fn) { state.retryHandler = fn; },

        fail(kind) {
            if (state.ready || state.errorKind) return; // ya terminó o ya se mostró un error
            clearTimeout(state.timer);
            state.errorKind = texts.es[kind] ? kind : 'network';
            const loader = $('loader');
            if (loader) loader.classList.add('is-error');
            render();
            const btn = $('load-error-retry');
            if (btn) btn.focus();
        },

        success() {
            if (state.ready) return;
            state.ready = true;
            clearTimeout(state.timer);
            const loader = $('loader');
            if (!loader) return;
            loader.style.opacity = '0';
            setTimeout(() => loader.remove(), 500);
        },

        retry() {
            // Si falló una librería (script del CDN) hay que recargar la página completa
            if (state.scriptFailed || typeof state.retryHandler !== 'function') {
                window.location.reload();
                return;
            }
            state.errorKind = null;
            const loader = $('loader');
            if (loader) loader.classList.remove('is-error');
            startTimer();
            state.retryHandler();
        }
    };

    window.AtlasBoot = AtlasBoot;
    document.documentElement.lang = state.lang;

    // Captura fallos de carga de los <script> imprescindibles (Three.js y Globe.gl).
    // Tailwind y Lucide son cosméticos: si fallan, el atlas sigue funcionando.
    window.addEventListener('error', (e) => {
        const el = e.target;
        if (el && el.tagName === 'SCRIPT' && el.hasAttribute('data-critical')) {
            state.scriptFailed = true;
            AtlasBoot.fail('libs');
        }
    }, true);

    document.addEventListener('DOMContentLoaded', () => {
        $('load-error-retry').addEventListener('click', () => AtlasBoot.retry());
        document.querySelectorAll('[data-error-lang]').forEach(btn => {
            btn.addEventListener('click', () => AtlasBoot.setLang(btn.dataset.errorLang));
        });
        // Textos iniciales de la pantalla de carga en el idioma detectado
        if (state.lang === 'en') {
            $('ui-loading-title').textContent = 'Loading 3D Atlas...';
            $('ui-loading-desc').textContent = 'Preparing geographic and historical data';
        }
        render();
    });

    startTimer();
})();
