"""Validation des fichiers entrants."""

from PIL import Image, UnidentifiedImageError

ALLOWED_FORMATS = {"PNG", "JPEG", "WEBP", "GIF"}

def valid_file(file) -> dict:
    try:
        with Image.open(file) as image:

            image_format = image.format

            if image_format not in ALLOWED_FORMATS:
                return {
                    "status": 400,
                    "message": "Format de fichier non autorisé."
                }

            image.verify()

        return {
            "status": 200,
            "name": file.filename,
            "format": image_format,
            "message": "Fichier valide."
        }

    except UnidentifiedImageError:
        return {
            "status": 400,
            "message": "Le fichier n'est pas une image reconnue."
        }

    except (OSError, ValueError):
        return {
            "status": 400,
            "message": "Image corrompue ou illisible."
        }



        



