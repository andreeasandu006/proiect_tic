# Plan proiect TIC – Adăposturi de animale 🐾

> **Pentru asistentul AI care citește acest fișier:** aici e contextul complet al proiectului.
> Lucrăm **pas cu pas, simplu**, iar eu (studenta) trebuie să înțeleg fiecare linie de cod,
> pentru că la prezentare explic codul și fac modificări live **fără AI**.
> Nu genera cod complex sau „wow”. Explică pe scurt ce face fiecare bucată.
> Verifică secțiunea **Status** ca să știi unde am rămas.

---

## 1. Ce se cere (pe scurt)

- Aplicație web full-stack: **Vue 3** (frontend) → **Express** (API REST) → **Firestore** (bază de date).
- **CRUD complet** pe **2 entități legate între ele**.
- **Autentificare**: doar utilizatorii logați pot modifica date.
- Frontend-ul **NU** scrie direct în Firestore. Totul trece prin API (altfel −25p).
- Cheia contului de serviciu, parolele și `.env` **nu ajung pe GitHub**.
- Istoric GitHub pe **minim 5 zile diferite**, cel puțin un commit pe fiecare etapă (altfel descalificare).
- Deciziile arhitecturale se scriu în `docs/ARCHITECTURE.md` (ce am ales, de ce, ce alternative existau).
- Fluxul cu coding agent (`.agents/`, `work/done/`) e **opțional**. **Nu îl folosim.**

---

## 2. Tema: Adăposturi de animale

- Un **adăpost** are mai multe **animale**.
- **Fără login**: poți vedea adăposturile și animalele.
- **Cu login**: poți adăuga, edita și șterge.

---

## 3. Modelul de date (Firestore, NoSQL)

```js
// colecția shelters
shelters/{id} → {
  name: "Adăpost Ghencea",
  city: "București",
  capacity: 40
}

// colecția animals
animals/{id} → {
  name: "Rex",
  species: "câine",          // "câine" | "pisică" | "altul"
  age: 3,                    // număr, >= 0
  status: "disponibil",      // "disponibil" | "rezervat" | "adoptat"
  shelter: { id: "s1", name: "Adăpost Ghencea" },  // copie (denormalizare)
  createdBy: "uid_utilizator"
}
```

**Decizii:**
- **Denormalizare:** animalul păstrează o copie `{ id, name }` a adăpostului, ca lista de animale să se încarce dintr-o singură citire.
- **Redenumire adăpost:** API-ul actualizează și `shelter.name` la toate animalele lui, cu `where('shelter.id', '==', id)` + `batch`.
- **Ștergere adăpost cu animale:** e blocată, API-ul răspunde cu **409 Conflict**.

---

## 4. API (Express)

| Metodă | Rută | Login? |
|---|---|---|
| GET | `/api/shelters`, `/api/shelters/:id` | nu |
| POST | `/api/shelters` | **da** |
| PUT | `/api/shelters/:id` | **da** |
| DELETE | `/api/shelters/:id` | **da** |
| GET | `/api/animals`, `/api/animals/:id` | nu |
| POST | `/api/animals` | **da** |
| PUT | `/api/animals/:id` | **da** |
| DELETE | `/api/animals/:id` | **da** |

**Coduri de stare:**
- `200` – OK
- `201` – creat
- `400` – date invalide
- `401` – nelogat / token invalid
- `404` – nu există
- `409` – adăpostul are animale
- `500` – eroare server

**Validări în API (exemple):**
- `name` e obligatoriu și nu poate fi gol.
- `age` e un număr ≥ 0.
- `species` și `status` trebuie să fie din listele permise.
- `capacity` e un număr întreg > 0.
- `shelter.id` trebuie să existe în colecția `shelters`.

---

## 5. Autentificare

- **Firebase Authentication**, cu email + parolă.
- Frontend-ul face login cu Firebase și primește un **ID token**.
- La fiecare cerere de scriere trimite header-ul `Authorization: Bearer <token>`.
- Un middleware din API verifică tokenul cu `admin.auth().verifyIdToken()`. Dacă nu e valid, răspunde cu `401`.
- În Vue, **navigation guards** blochează paginile de adăugare/editare dacă utilizatorul nu e logat.

---

## 6. Frontend (Vue 3 + Vuetify)

- **Pagini:**
  - Login / Register
  - Animale (listă + filtru după status)
  - Formular animal (adaugă / editează)
  - Adăposturi (listă)
  - Formular adăpost
- **Pinia (store-uri):**
  - `auth` – cine e logat
  - `animals` – lista de animale
  - `shelters` – lista de adăposturi
- **Componente reutilizabile:** bara de navigare, card animal, dialog de confirmare la ștergere.
- **Validări:** în formular (reguli Vuetify), plus afișarea erorilor venite de la API (400, 409).
- **Proxy Vite:** `/api` → `http://localhost:3000`.

---

## 7. Securitate

- **Reguli Firestore:** `allow read, write: if false;`. Browserul nu are acces direct, doar API-ul, prin Admin SDK.
- În `.gitignore` intră: `serviceAccountKey.json`, `.env`, `node_modules/`.

---

## 8. Structura repo-ului

```
proiect_tic/
  api/                  ← Express
    src/
      app.js
      firestore.js
      middleware/auth.js
      routes/shelters.js
      routes/animals.js
    seed.js
    .env                (nu se urcă pe GitHub)
  web/                  ← Vue (create-vue)
    src/
      views/
      components/
      stores/
      router/
  docs/
    PLAN_PROIECT.md     ← acest fișier
    GLOSAR.md           ← explicațiile termenilor
    ARCHITECTURE.md
  README.md
```

---

## 9. Etape și timp estimat

| # | Etapă | Ce iese | Ore |
|---|---|---|---|
| 0 | Pregătire | Node.js, proiect Firebase, `gh auth login` | 0.5–1 |
| 1 | Proiectul Express | server, middleware (`express.json`, `cors`, `morgan`), `.env`, `/api/health` | 1–1.5 |
| 2 | Proiectul Vue | create-vue cu Router + Pinia, Vuetify, proxy către API | 1–1.5 |
| 3 | Conexiunea Firestore | `firestore.js` (Admin SDK), reguli de securitate | 1 |
| 4 | Citirea datelor | rute GET, liste în UI, layout responsive | 2–3 |
| 5 | Date de test | `seed.js` cu Faker (adăposturi + animale) | 0.5–1 |
| 6 | Autentificare | login/register, middleware auth, navigation guards | 2–3 |
| 7 | Scriere în API | POST/PUT/DELETE cu validări și coduri de stare | 2–3 |
| 8 | CRUD în frontend | formulare, ștergere, store-uri Pinia | 2–3 |
| 9 | Mesaje de validare | validări în formulare + erorile API afișate | 1–1.5 |
| 10 | Documentație | `ARCHITECTURE.md`, `README.md` | 1 |
| | **Total** | | **~15–22 h** |

Separat: **2–3 ore de exersat modificări live** fără AI (de ex. câmp nou `vaccinat`, cu validare în frontend și în API).

---

## 10. Calendar (minim 5 zile, commit + push în fiecare zi)

| Zi | Etape |
|---|---|
| Ziua 1 | 0, 1, 2 |
| Ziua 2 | 3, 4, 5 |
| Ziua 3 | 6 |
| Ziua 4 | 7 |
| Ziua 5 | 8, 9, 10 |
| Opțional | bonus: sortare după mai multe criterii (+5p) |

---

## 11. Status

- [ ] 0. Pregătire (Node.js, Firebase, GitHub)
- [x] 1. Proiectul Express
- [x] 2. Proiectul Vue
- [x] 3. Conexiunea Firestore
- [x] 4. Citirea datelor
- [x] 5. Date de test
- [x] 6. Autentificare
- [ ] 7. Scriere în API
- [ ] 8. CRUD în frontend
- [ ] 9. Mesaje de validare
- [ ] 10. Documentație

**Note / unde am rămas:**
- Etapa 1 este implementată și verificată: serverul Express rulează pe portul 3000, iar GET /api/health răspunde cu {"status":"ok"}.
- Etapa 2 este implementată și verificată: proiectul Vue are Router, Pinia, Vuetify și proxy către API-ul Express.
- Etapa 3 este implementată și verificată: API-ul se conectează la Firestore prin Firebase Admin SDK; cheia este ignorată de Git, iar regulile production blochează accesul direct din browser.
- Etapa 4 este implementată și verificată: rutele GET citesc adăposturi și animale; Vue afișează listele și mesaje când sunt goale.
- Etapa 5 este implementată și verificată: scriptul seed a scris 3 adăposturi și 5 animale de test, iar API-ul și proxy-ul Vue le citesc.
- Etapa 6 este implementată și verificată: înregistrarea și conectarea Firebase funcționează, ruta de cont este protejată, iar API-ul verifică ID token-ul.
- Etapa 7 este implementată local: rutele POST/PUT/DELETE sunt protejate, validează datele și respectă legătura animal-adăpost; testele de validare și răspunsurile 401 au trecut. Mai trebuie testată o scriere reală cu token valid.
- Instalarea Firebase Admin a raportat avertismente moderate de audit pentru dependențe; nu am folosit `npm audit fix --force`.
