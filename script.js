// FreiRaum – kleine Helfer für die Seite

// ==========================================================================
// EINSTELLUNGEN: Hier könnt ihr ohne Programmierkenntnisse Werte ändern.
// ==========================================================================
var FREIRAUM = {
    // ID des Tally-Formulars für die Interessensliste.
    // Beispiel: Ist der Link https://tally.so/r/w4Xyz9, dann ist die ID "w4Xyz9".
    // Leer lassen, solange es noch kein Formular gibt.
    tallyFormId: '',

    // Zähler im Bereich "Mitmachen". Regelmässig aus Tally abschreiben.
    anmeldungen: 0,
    hochschulen: 0,

    // Der Zähler erscheint erst ab dieser Anzahl Anmeldungen.
    zaehlerAbAnzahl: 50
};
// ==========================================================================


// 1) Räume nach Stadt filtern
document.querySelectorAll('.filter button').forEach(function (button) {
    button.addEventListener('click', function () {
        var city = button.dataset.filter;

        document.querySelectorAll('.filter button').forEach(function (b) {
            b.setAttribute('aria-pressed', b === button ? 'true' : 'false');
        });

        document.querySelectorAll('.location').forEach(function (location) {
            location.hidden = city !== 'alle' && location.dataset.city !== city;
        });
    });
});


// 2) Timify-Buttons auch mit der Tastatur (Enter / Leertaste) öffnen
document.querySelectorAll('.timify-button').forEach(function (button) {
    button.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            button.click();
        }
    });
});


// 3) Menü auf dem Smartphone öffnen und schliessen
var menuToggle = document.querySelector('.menu-toggle');
var mainNav = document.getElementById('hauptmenu');

function setMenu(open) {
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mainNav.classList.toggle('is-open', open);
    document.body.classList.toggle('menu-open', open);
}

if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', function () {
        setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
    });

    // Nach einem Klick auf einen Link das Menü wieder schliessen
    mainNav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () { setMenu(false); });
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') setMenu(false);
    });
}


// 4) Aktionsleiste unten erst einblenden, wenn der obere Bereich weggescrollt ist
var mobileBar = document.getElementById('mobile-bar');
var hero = document.querySelector('.hero');

if (mobileBar && hero && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
        mobileBar.classList.toggle('is-visible', !entries[0].isIntersecting);
    }).observe(hero);
} else if (mobileBar) {
    mobileBar.classList.add('is-visible');
}


// 5) Zähler "Studierende sind schon dabei"
if (FREIRAUM.anmeldungen >= FREIRAUM.zaehlerAbAnzahl) {
    document.getElementById('signup-count').textContent = FREIRAUM.anmeldungen.toLocaleString('de-CH');
    document.getElementById('signup-schools').textContent = FREIRAUM.hochschulen;
    document.getElementById('signup-counter').hidden = false;
}


// 6) Tally-Formular einsetzen (nur wenn eine Formular-ID eingetragen ist)
if (FREIRAUM.tallyFormId) {
    var placeholder = document.getElementById('signup-placeholder');
    var iframe = document.createElement('iframe');
    iframe.setAttribute('data-tally-src',
        'https://tally.so/embed/' + encodeURIComponent(FREIRAUM.tallyFormId) +
        '?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1');
    iframe.setAttribute('loading', 'lazy');
    iframe.setAttribute('height', '480');
    iframe.setAttribute('title', 'Anmeldung zur FreiRaum-Interessensliste');
    placeholder.replaceWith(iframe);

    var tallyScript = document.createElement('script');
    tallyScript.src = 'https://tally.so/widgets/embed.js';
    tallyScript.onload = function () {
        if (window.Tally) window.Tally.loadEmbeds();
    };
    document.body.appendChild(tallyScript);
}
