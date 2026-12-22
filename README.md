# RemoveImgApp

Application web de suppression d'arrière-plan pour images fixes et GIF animés.

## Stack

**Frontend :** React 19, TypeScript, Vite, Tailwind CSS 4, DaisyUI 5, React Router, Lucide React.

**Backend :** Python, Flask, Flask-CORS, rembg (CPU), Pillow, python-dotenv.

## Architecture

```text
removeimgapp/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── upload/
│   │   │   └── result/
│   │   ├── pages/
│   │   ├── services/
│   │   └── types/
│   ├── package.json
│   └── vite.config.ts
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

## Frontend

Depuis le dossier `frontend` :

```powershell
npm install
Copy-Item .env.example .env
npm run dev
```

Application : http://localhost:5173

## Backend

Python 3.11 ou 3.12 recommandé. Depuis le dossier `backend` :

```powershell
py -3.11 -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
python run.py
```

API : http://localhost:5000

- `GET /api/health` : contrôle de disponibilité.
- `POST /api/remove-background` : route réservée, traitement à implémenter.

Le premier lancement de rembg peut télécharger son modèle et nécessiter une connexion Internet.

## État du dépôt

Le squelette du projet, les configurations et l'interface de départ sont en place. Les fonctions de traitement, la validation des fichiers et la liaison frontend/API restent à développer.
