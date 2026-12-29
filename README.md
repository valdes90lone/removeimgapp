# RemoveImgApp

Application web de suppression d'arrière-plan pour images fixes et GIF animés.

## Fonctionnalités

- Import d'images PNG, JPG/JPEG et WEBP.
- Import de GIF animés.
- Suppression du fond avec rembg (CPU).
- Export PNG pour les images fixes et GIF pour les animations.
- Validation des fichiers et messages d'erreur explicites.
- Taille maximale configurable (10 Mo par défaut).

## Stack

**Frontend :** React 19, TypeScript, Vite, Tailwind CSS 4, DaisyUI 5, React Router, Lucide React.

**Backend :** Python, Flask, Flask-CORS, rembg (CPU), Pillow, python-dotenv.

## Architecture

```text
removeimgapp/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── types/
│   └── package.json
└── backend/
    ├── app/
    │   ├── routes/
    │   ├── services/
    │   └── utils/
    ├── uploads/
    ├── outputs/
    ├── requirements.txt
    └── run.py
```

## Installation et lancement

Ouvrir deux terminaux depuis la racine du dépôt.

### 1. Backend (Python 3.12 ou 3.13 conseillé)

Depuis `backend` :

```powershell
py -3.13 -m venv .venv
.venv\\Scripts\\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
python run.py
```

API : http://localhost:5000

### 2. Frontend

Depuis `frontend` :

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Application : http://localhost:5173

## Configuration

Backend, dans `backend/.env` :

- `FLASK_HOST` : adresse d'écoute (défaut `127.0.0.1`).
- `FLASK_PORT` : port Flask (défaut `5000`).
- `FLASK_DEBUG` : mode debug (défaut `true`).
- `FRONTEND_ORIGIN` : origine autorisée par CORS (défaut `http://localhost:5173`).
- `MAX_CONTENT_LENGTH_MB` : taille maximale en Mo (défaut `10`).

Frontend, dans `frontend/.env` :

- `VITE_API_BASE_URL` : URL de base du backend (défaut `http://localhost:5000`).

## API

| Méthode | Route | Description |
|---|---|---|
| GET | `/api/health` | Vérifier la disponibilité de l'API |
| POST | `/api/remove-background` | Envoyer un fichier via le champ multipart `file` |

La route de traitement renvoie directement le média généré : PNG pour une image fixe, GIF pour une animation.

Les erreurs API sont renvoyées en JSON avec `status`, `code` et `message`. Codes courants : 400 (fichier absent/invalide), 413 (fichier trop volumineux), 415 (format non pris en charge), 500 (échec du traitement).

Le premier lancement de rembg peut télécharger le modèle IA et nécessite une connexion Internet. Les lancements suivants réutilisent la session mise en cache.
