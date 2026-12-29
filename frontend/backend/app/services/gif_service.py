"""Traitement des GIF animés image par image."""

from pathlib import Path

from PIL import Image
from rembg import remove
from werkzeug.datastructures import FileStorage

from app.utils.file_manager import generate_name
from app.utils.session import get_session


def remove_gif_background(
    input_path: str | Path | FileStorage,
    output_path: str | Path,
) -> str:
    if isinstance(input_path, FileStorage):
        input_path.stream.seek(0)
        source_file = input_path.stream
    else:
        source_file = Path(input_path)

    output_folder = Path(output_path)
    output_folder.mkdir(parents=True, exist_ok=True)

    with Image.open(source_file) as gif:
        frames = []
        durations = []
        total_frames = getattr(gif, "n_frames", 1)
        loop = gif.info.get("loop", 0)

        for frame_index in range(total_frames):
            gif.seek(frame_index)
            durations.append(gif.info.get("duration", 100))
            frame = gif.convert("RGBA").copy()
            processed = remove(frame, session=get_session())

            if not isinstance(processed, Image.Image):
                raise TypeError("Le traitement d'une frame GIF n'a pas retourné une image.")

            frames.append(processed.convert("RGBA"))

        if not frames:
            raise ValueError("Le GIF ne contient aucune frame exploitable.")

        filename = generate_name("gif")
        destination = output_folder / filename

        frames[0].save(
            destination,
            format="GIF",
            save_all=True,
            append_images=frames[1:],
            duration=durations,
            loop=loop,
            disposal=2,
            optimize=False,
        )

    return filename
