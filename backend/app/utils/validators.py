"""Validation des fichiers entrants."""

ALLOWED_EXTENSIONS = {"jpg", "jpeg", "png", "webp", "gif"}

def is_allowed_extension(filename: str) -> bool:
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS
