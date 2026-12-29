"""Validation des fichiers entrants."""

from werkzeug.datastructures import FileStorage
from PIL import Image, UnidentifiedImageError

ALLOWED_FORMATS = {"PNG", "JPEG", "WEBP", "GIF"}


def valid_file(file: FileStorage) -> dict:
    """Validate the actual image content, not only its filename."""
    if not file or not file.filename:
        return {"status": 400, "code": "NO_FILE", "message": "Aucun fichier sélectionné."}

    try:
        file.stream.seek(0)
        with Image.open(file.stream) as image:
            image_format = image.format

            if image_format not in ALLOWED_FORMATS:
                return {
                    "status": 415,
                    "code": "UNSUPPORTED_FORMAT",
                    "message": "Format non pris en charge. Utilisez PNG, JPG, WEBP ou GIF.",
                }

            image.verify()

        return {
            "status": 200,
            "format": image_format.lower(),
            "message": "Fichier valide.",
        }

    except UnidentifiedImageError:
        return {
            "status": 400,
            "code": "INVALID_IMAGE",
            "message": "Le fichier envoyé n'est pas une image reconnue.",
        }
    except (OSError, ValueError, Image.DecompressionBombError):
        return {
            "status": 400,
            "code": "CORRUPTED_IMAGE",
            "message": "L'image est corrompue ou ne peut pas être lue.",
        }
    finally:
        # Pillow.verify() consumes the stream. Processing services must read it
        # again from the beginning.
        try:
            file.stream.seek(0)
        except (AttributeError, OSError):
            pass
