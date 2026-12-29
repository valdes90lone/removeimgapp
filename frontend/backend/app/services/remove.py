"""Dispatch uploaded media to the appropriate processor."""

from pathlib import Path
from werkzeug.datastructures import FileStorage

from app.services.gif_service import remove_gif_background
from app.services.image_service import remove_image_background


def remove(image_format: str, uploaded_file: FileStorage, output_path: str | Path) -> str:
    if image_format.lower() == "gif":
        return remove_gif_background(uploaded_file, output_path)

    return remove_image_background(uploaded_file, output_path)
