// Kleines Skript für die Website. Hier muss normalerweise nichts geändert werden.

// 1) Menü auf dem Handy auf- und zuklappen
var knopf = document.querySelector('.menue-knopf');
var menue = document.querySelector('.menue');
if (knopf && menue) {
  knopf.addEventListener('click', function () {
    menue.classList.toggle('offen');
  });
  // Menü nach Klick auf einen Link wieder schließen
  menue.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      menue.classList.remove('offen');
    });
  });
}

// 2) Vorher-Nachher-Regler
document.querySelectorAll('.vergleich-bild').forEach(function (box) {
  var regler = box.querySelector('.regler');
  var vorher = box.querySelector('.vorher-ebene');
  function aktualisieren() {
    vorher.style.clipPath = 'inset(0 ' + (100 - regler.value) + '% 0 0)';
    box.style.setProperty('--position', regler.value + '%');
  }
  regler.addEventListener('input', aktualisieren);
  aktualisieren();
});

// 3) Drehkarten (Persönlichkeiten): Klick dreht die Karte um
document.querySelectorAll('.flip').forEach(function (karte) {
  karte.addEventListener('click', function () {
    var gedreht = karte.classList.toggle('gedreht');
    karte.setAttribute('aria-pressed', gedreht ? 'true' : 'false');
  });
});
