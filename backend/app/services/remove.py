from app.services.gif_service import remove_gif_background
from app.services.image_service import remove_image_background
from pathlib import Path
from config import BASE_DIR

upload = fr"{BASE_DIR}/uploads"
output = fr"{BASE_DIR}/outputs"
def remove(format : str, file):
    if format.lower() == "gif" :
       return remove_gif_background(file, output)
    else :
       return remove_image_background(file, output)
