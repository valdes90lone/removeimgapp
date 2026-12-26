from app.services.gif_service import remove_gif_background
from app.services.image_service import remove_image_background
from pathlib import Path
from config import BASE_DIR

upload = fr"{BASE_DIR}/app/upload"
output = fr"{BASE_DIR}/app/output"
def remove(format : str, file):
    if format.lower() == "gif" :
        remove_gif_background(file, output)
    else :
        remove_image_background(file, output)
