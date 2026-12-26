"""Traitement des images fixes avec rembg et Pillow."""
from PIL import Image
from rembg import remove, new_session
from pathlib import Path
from app.utils.file_manager import generate_name

def remove_image_background(input_path: str, output_path: str) -> str:
    # TODO: ouvrir l'image, appeler rembg.remove et enregistrer un PNG transparent.
    
    try :
        with Image.open(input_path) as source : 
            input = Path(input_path)
            output = Path(output_path)
            session = new_session("u2netp")
            new = source.convert("RGBA")
            result = remove(new, session=session)
            filename = generate_name("PNG")
            destination = output/filename
            if isinstance(result, Image.Image) :
                result.save(destination, format="PNG")

            return filename

    except : 
        return "Impossible de créer l'image"

remove_image_background(fr"C:\Users\VALDES\Desktop\HTML\Portofolio\backend\removeimgapp\backend\uploads\test.png", fr"C:\Users\VALDES\Desktop\HTML\Portofolio\backend\removeimgapp\backend\outputs")