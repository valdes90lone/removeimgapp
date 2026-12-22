# Backend

## Environnement recommandé

Python 3.11 ou 3.12 est recommandé pour faciliter la compatibilité des dépendances de traitement d'image sous Windows.

## Installation (PowerShell)

```powershell
py -3.11 -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
python run.py
```

API locale : http://localhost:5000

- GET /api/health : vérification de l'API.
- POST /api/remove-background : endpoint réservé, traitement à implémenter.

Le premier lancement de rembg peut télécharger son modèle et nécessiter une connexion Internet.
