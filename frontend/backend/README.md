# Backend RemoveImgApp

## Environnement

Python 3.12 ou 3.13 est conseillé. Créez l'environnement virtuel depuis ce dossier :

```powershell
py -3.13 -m venv .venv
.venv\\Scripts\\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
python run.py
```

API locale : http://localhost:5000

- `GET /api/health` : vérification de l'API.
- `POST /api/remove-background` : traitement d'une image ou d'un GIF. Le fichier doit être envoyé dans le champ multipart `file`.

Le premier lancement de rembg peut télécharger son modèle et nécessite une connexion Internet. Le modèle est ensuite conservé en session pour éviter de le recharger à chaque requête.

La taille maximale des fichiers est de 10 Mo par défaut. Elle peut être modifiée avec `MAX_CONTENT_LENGTH_MB` dans le fichier `.env`.
