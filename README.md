iFleet Cars – React + Vite + Redux Toolkit + Firebase + Tailwind
Ez a projekt egy production‑ready frontend alkalmazás, amely Firebase Authentication‑t használ bejelentkezéshez/regisztrációhoz, majd egy REST API‑ból autókat és pozícióikat listázza. A cél: bemutatni a tiszta architektúrát, a modern frontend stack használatát és a reviewer‑barát UX megoldásokat.

Futtatás (React web)
1. Telepítés
npm install
2. Környezeti változók
Másold a .env.example fájlt .env néven, majd töltsd ki a saját Firebase adataiddal:
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id

# Autók API
VITE_CARS_API_USERNAME=icelldeveltest
VITE_CARS_API_PASSWORD=jUXgTtluAgshn1mDZnkB
VITE_CARS_API_URL=https://autok.ifleet.hu/develbeugro?sessionId=Mr2Gbdax9cac93LDUMZPZqQssFfbaIB9

3. Fejlesztői szerver indítása
npm run dev

Ez alapértelmezetten a http://localhost:5173 címen indul.

4. Production build
npm run build
npm run preview

Firebase konfiguráció
Nyisd meg a Firebase Console‑t.

Hozz létre egy új projektet (vagy használd a meglévőt).

Engedélyezd az Authentication → Sign‑in method → Email/Password opciót.

A projekt beállításainál másold ki a web app konfigurációs adatokat:

apiKey

authDomain

projectId

appId

messagingSenderId

Illeszd be ezeket a .env fájlba a VITE_FIREBASE_* változókhoz.

Architektúra:

src/
 ├─ app/            # Redux store és typed hookok
 ├─ components/     # Layout, Loader, ErrorState, ErrorBoundary
 ├─ features/
 │   ├─ auth/       # Auth slice + UI komponensek
 │   └─ cars/       # Cars slice + UI komponensek
 ├─ pages/          # Oldalak (Login, Register, Cars, CarDetail)
 ├─ routes/         # AppRouter + PrivateRoute
 ├─ services/       # API wrapper (Basic Auth)
 ├─ firebase.ts     # Firebase init
 ├─ main.tsx        # Entry point
 └─ index.css       # Tailwind base


- React + Vite + TS: modern, gyors, típusbiztos fejlesztés.
- Redux Toolkit: auth és cars állapot szeparált slice-okban.
- Firebase Authentication: regisztráció, bejelentkezés, kijelentkezés.
- REST API integráció: Basic Auth, autók listázása, pozíciók idő szerinti rendezése.
- Tailwind CSS: utility-first stílus, konzisztens UI.
- Error handling: ErrorBoundary + komponens szintű hibakezelés.
- Protected routes: csak bejelentkezve érhetők el az autók.

Funkciók:

- Regisztráció: új felhasználók létrehozása.
- Bejelentkezés: meglévő felhasználók belépése.
- Kijelentkezés: minden oldalon elérhető gomb.
- Autók listája: ábécé sorrendben, pozíciók számával.
- Autó részletei: pozíciók idő szerint (legújabb elöl).
- Frissítés gomb: újra betölti az autókat.
- Hibakezelés: felhasználóbarát üzenetek, retry gomb.
- Globális ErrorBoundary: render hibák elkapása.

Reviewer checklist:

1. Indítsd a projektet: npm run dev
2. Nyisd meg: http://localhost:5173
3. Kattints "Regisztrálj itt" → hozz létre új felhasználót
4. Jelentkezz be az új fiókkal
5. Látod az autók listáját (ábécé sorrendben, pozíciók számával)
6. Kattints egy autóra → részletes pozíciólista (legújabb elöl)
7. Használd a "Frissítés" gombot az újratöltéshez
8. Próbáld ki a "Kijelentkezés" gombot a fejlécben
9. Hibás API vagy auth esetén látsz hibaüzenetet és retry lehetőséget

Hasznos parancsok:

- npm run dev – fejlesztői szerver indítása
- npm run build – production build készítése
- npm run preview – build előnézete
- npm run lint – kódellenőrzés
- npm run format – Prettier formázás