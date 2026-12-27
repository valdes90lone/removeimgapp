"""Traitement des GIF animés image par image."""
from pathlib import Path
from PIL import Image
from rembg import remove
from werkzeug.datastructures import FileStorage
from app.utils.session import get_session

from app.utils.file_manager import generate_name

def remove_gif_background(input_path: str|FileStorage, output_path: str)->str:
    # TODO: traiter les frames et préserver durée, boucle et paramètres d'animation.
    if(isinstance(input_path, FileStorage)):
        source_file = input_path.stream
    else :
        source_file = Path(input_path) 

    with Image.open(source_file) as gif :
        frames =[]
        durees =[] 
        total_frame = gif.n_frames
        name = generate_name("gif")
        destination = Path(output_path)/name
        for n in range(total_frame):
            gif.seek(n)
            durees.append(gif.info.get("duration", 100))
            converted = gif.convert("RGBA").copy()
            removed = remove(converted, session=get_session())
            frames.append(removed)
        frames[0].save(
            destination,
            save_all=True,
            append_images=frames[1:],
            duration=durees,
            loop=0,
            disposal=2,
        )
        return name  

        

    
