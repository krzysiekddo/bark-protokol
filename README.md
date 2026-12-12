# BARK – protokół treningowy

Mobilna aplikacja webowa (PWA) z protokołem treningowym USG barku. Statyczna, bez budowania, hostowana na GitHub Pages. Działa offline po pierwszym otwarciu i można ją dodać do ekranu głównego telefonu.

## Struktura
- `js/data.js` – cała treść (tytuły, legenda, pozycja pacjenta, badanie, nagrania)
- `img/<nr>-usg.jpg`, `-glowica.jpg`, `-badajacy.jpg`, `-nagranie.jpg` – obrazy wycięte ze slajdów
- `sw.js` – cache offline (po zmianie treści podbij `CACHE = "bark-vN"`)

## Nagrania
W PDF są tylko kadry. Aby podpiąć film, w `js/data.js` ustaw w sekcji `video: "video/1.mp4"` (plik w repo) albo `video: "youtube:ID"`.

## Lokalnie
`python3 -m http.server` w katalogu repo i otwórz http://localhost:8000
