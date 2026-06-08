# Frontend React - Movie Watchlist

Ky eshte frontend-i per projektin **Movie Watchlist**.

## Kerkesat teknike te plotesuara

- Komponente funksionale React
- React Hooks: useState, useEffect
- React Router per navigim
- Forma Login/Register
- Interaktivitet me API:
  - Shfaqje filmash
  - Shtim filmi
  - Perditesim filmi
  - Fshirje filmi

## Faqet kryesore

- Login
- Register
- Dashboard
- Movies / Watchlist

## Instalimi

Hap folderin ne VS Code dhe shkruaj:

```bash
npm install
```

Pastaj:

```bash
npm run dev
```

Frontend hapet zakonisht te:

```text
http://localhost:5173
```

## Backend qe pret frontend-i

Frontend-i lidhet me:

```text
http://localhost:5000/api/movies
```

Endpoint-et qe duhen ne backend:

```text
GET    /api/movies
POST   /api/movies
PUT    /api/movies/:id
DELETE /api/movies/:id
```

## Shembull JSON per nje film

```json
{
  "title": "Inception",
  "genre": "Sci-Fi",
  "year": 2010,
  "rating": 9,
  "status": "Watched",
  "review": "Film shume interesant."
}
```

## Login/Register

Per thjeshtesi, Login/Register ruhen ne localStorage.
Fillimisht bej Register, pastaj Login.
