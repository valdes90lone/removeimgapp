from uuid import uuid4

from pathlib import Path
"""Gestion des fichiers temporaires et noms sûrs."""

# TODO: noms uniques, stockage temporaire et nettoyage après réponse/erreur.


def generate_name(extension:str)->str:
    return f"{uuid4().hex}.{extension}"

def save_octets(folder:Path, octets:bytes, extension : str) :
    new_folder = Path(folder)
    new_folder.mkdir(parents=True, exist_ok=True)
    file = generate_name(extension) 
    file_path = new_folder/ file
    file_path.write_bytes(octets)
    return file_path

def delete_file(path:Path):
    print("Suppression éffectué")
    return path.unlink(missing_ok=True)

my_path = Path(
    r"C:\Users\VALDES\Desktop\HTML\Portofolio\backend\removeimgapp\backend"
)

file_path = save_octets(my_path, b"I'm riche", "txt")
delete_file(file_path)
