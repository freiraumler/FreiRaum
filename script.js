// FreiRaum – kleine Helfer für die Seite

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
