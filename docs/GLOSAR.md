# Glosar – termeni de bază

## Generali
- **CRUD** = cele 4 operații pe date: **C**reate (adaugi), **R**ead (citești), **U**pdate (modifici), **D**elete (ștergi).
- **Frontend** = partea pe care o vede utilizatorul în browser (la noi, Vue).
- **Backend / API** = serverul care primește cereri, verifică datele și vorbește cu baza de date (la noi, Express).
- **Full-stack** = aplicație care are și frontend, și backend, și bază de date.
- **SPA (single-page application)** = site care nu se reîncarcă la fiecare click, doar schimbă bucăți din pagină.
- **Entitate** = un tip de obiect din aplicație (la noi: adăpost, animal).
- **Relație** = legătura dintre entități (un adăpost are mai multe animale).

## API și HTTP
- **HTTP** = „limba” în care browserul vorbește cu serverul.
- **Request (cerere)** = ce trimite browserul către server.
- **Response (răspuns)** = ce trimite serverul înapoi.
- **REST** = un mod standard de a organiza rutele: `GET /api/animals`, `POST /api/animals` etc.
- **Rută / endpoint** = o adresă din API care face ceva anume (de ex. `/api/animals/:id`).
- **GET** = cere date (Read).
- **POST** = creează ceva nou (Create).
- **PUT** = modifică ceva existent (Update).
- **DELETE** = șterge (Delete).
- **JSON** = formatul în care trimitem datele: `{ "name": "Rex", "age": 3 }`.
- **Cod de stare (status code)** = un număr care spune cum a mers cererea: 200 OK, 201 creat, 400 date greșite, 401 nelogat, 404 nu există, 409 conflict, 500 eroare pe server.
- **Middleware** = funcție din Express care rulează **înainte** de rută (de ex. verifică dacă ești logată).
- **Validare** = verificarea datelor înainte de salvare (de ex. vârsta nu poate fi negativă).
- **CORS** = regulă de securitate a browserului care decide ce site-uri au voie să cheme API-ul.
- **Logging** = afișarea în consolă a cererilor primite, ca să vezi ce se întâmplă (la noi, cu `morgan`).

## Baza de date (Firestore)
- **Firebase** = platforma Google care include Firestore, Authentication, Storage.
- **Firestore** = baza de date NoSQL din Firebase.
- **NoSQL** = bază de date fără tabele; datele sunt documente de tip JSON.
- **Colecție** = grup de documente (de ex. `animals`), cam ca un tabel.
- **Document** = un singur obiect din colecție (de ex. Rex), cam ca un rând dintr-un tabel.
- **ID** = codul unic al unui document.
- **Denormalizare** = copiezi niște date în mai multe locuri (numele adăpostului în fiecare animal), ca să citești mai repede.
- **Normalizare** = fiecare informație stă într-un singur loc, ca în SQL (opusul denormalizării).
- **Batch** = mai multe scrieri trimise împreună, deodată.
- **Admin SDK** = biblioteca prin care serverul are acces complet la Firebase.
- **Cont de serviciu (service account)** = „contul” serverului la Firebase; cheia lui e un fișier `.json` **secret**.
- **Reguli de securitate** = regulile din Firestore care spun cine are voie să citească sau să scrie direct din browser.
- **Seed** = script care umple baza de date cu date de test.
- **Faker** = bibliotecă care generează date false (nume, orașe, numere).

## Frontend (Vue)
- **Vue 3** = framework-ul JavaScript în care facem interfața.
- **Componentă** = bucată reutilizabilă de interfață (de ex. un card de animal).
- **create-vue** = comanda care creează scheletul unui proiect Vue.
- **Vite** = unealta care pornește și construiește proiectul Vue.
- **Vue Router** = se ocupă de pagini: `/animals` arată o pagină, `/login` alta.
- **Pinia** = locul unde ținem datele folosite în mai multe pagini (cine e logat, lista de animale).
- **Store** = un „sertar” din Pinia (de ex. store-ul `auth`).
- **Vuetify** = bibliotecă de componente gata stilizate (butoane, formulare, carduri).
- **Responsive** = site-ul arată bine și pe telefon, și pe laptop.
- **Proxy** = setare din Vite care trimite cererile `/api/...` de la site către serverul Express.

## Autentificare și securitate
- **Autentificare** = verificarea identității (cine ești: login).
- **Autorizare** = verificarea drepturilor (ce ai voie să faci).
- **Firebase Authentication** = serviciul Firebase pentru login cu email și parolă.
- **Token (ID token / JWT)** = „biletul” primit la login, pe care browserul îl trimite la fiecare cerere ca dovadă că ești logată.
- **Header `Authorization`** = locul din cerere unde se pune tokenul: `Bearer <token>`.
- **Navigation guard** = verificare în Vue Router care nu te lasă pe o pagină dacă nu ești logată.
- **`.env`** = fișier cu setări secrete (porturi, căi către chei), care **nu** se urcă pe GitHub.
- **`.gitignore`** = lista fișierelor pe care Git le ignoră.

## Git
- **Git** = program care salvează istoricul modificărilor din cod.
- **Commit** = o „salvare” a codului, cu un mesaj despre ce ai schimbat.
- **Push** = trimiți commit-urile pe GitHub.
- **Repository (repo)** = folderul proiectului, cu tot istoricul lui.
