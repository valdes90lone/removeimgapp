import io
import logging
from pathlib import Path

import numpy as np
from PIL import Image
from rembg import remove
from werkzeug.datastructures import FileStorage
from app.utils.session import get_session
from app.utils.file_manager import generate_name


logger = logging.getLogger(__name__)


def remove_image_background(
    input_file: FileStorage | str | Path,
    output_path: str | Path
) -> str:

    try:
        # Préparer le fichier source
        if isinstance(input_file, FileStorage):
            input_file.stream.seek(0)
            source_file = input_file.stream
        else:
            source_file = Path(input_file)

        # Créer le dossier de destination
        output_folder = Path(output_path)
        output_folder.mkdir(parents=True, exist_ok=True)

        # Ouvrir et convertir l'image
        with Image.open(source_file) as source:
            image = source.convert("RGBA")

        # Supprimer l'arrière-plan
        result = remove(image, session=get_session())

        # Convertir le résultat en image Pillow si nécessaire
        if isinstance(result, bytes):
            with Image.open(io.BytesIO(result)) as processed:
                result_image = processed.convert("RGBA")

        elif isinstance(result, Image.Image):
            result_image = result.convert("RGBA")

        elif isinstance(result, np.ndarray):
            result_image = Image.fromarray(result).convert("RGBA")

        else:
            raise TypeError("Type de résultat rembg non pris en charge.")

        # Enregistrer l'image
        filename = generate_name("png")
        destination = output_folder / filename

        result_image.save(destination, format="PNG")

        return filename

    except Exception:
        logger.exception("Erreur pendant la suppression de l'arrière-plan.")
        raise