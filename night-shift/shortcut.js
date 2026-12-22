// Night Shift — click the flying disk or type POMELO.
(function () {
    const link = document.getElementById('night-shift');
    const code = 'POMELO';
    let keys = '';

    link.addEventListener('click', function () {
        window.SecretTracker?.discover('night_shift');
    });

    document.addEventListener('keydown', function (event) {
        if (event.ctrlKey || event.metaKey || event.altKey || event.repeat ||
            event.target.isContentEditable || event.target.matches?.('input, textarea, select')) return;
        keys = (keys + event.key.toUpperCase()).slice(-code.length);
        if (keys === code) {
            keys = '';
            link.click();
        }
    });
})();
