"""HTTP endpoint for background removal."""

import logging
from pathlib import Path

from flask import Blueprint, current_app, jsonify, request, send_from_directory
from werkzeug.exceptions import RequestEntityTooLarge

from app.services.remove import remove
from app.utils.validators import valid_file

logger = logging.getLogger(__name__)
media_bp = Blueprint("media", __name__)


@media_bp.post("/remove-background")
def remove_background():
    uploaded_file = request.files.get("file")

    if uploaded_file is None or not uploaded_file.filename:
        return jsonify(
            status="error",
            code="NO_FILE",
            message="Veuillez sélectionner une image ou un GIF.",
        ), 400

    validation = valid_file(uploaded_file)
    if validation["status"] != 200:
        return jsonify(
            status="error",
            code=validation["code"],
            message=validation["message"],
        ), validation["status"]

    output_path = None
    try:
        output_name = remove(
            validation["format"],
            uploaded_file,
            current_app.config["OUTPUT_FOLDER"],
        )
        output_path = Path(current_app.config["OUTPUT_FOLDER"]) / output_name

        response = send_from_directory(
            current_app.config["OUTPUT_FOLDER"],
            output_name,
            as_attachment=False,
            download_name=output_name,
        )
        response.headers["Cache-Control"] = "no-store"

        # Remove the generated file after Flask has finished streaming it.
        response.call_on_close(lambda: output_path.unlink(missing_ok=True))
        return response

    except Exception:
        if output_path is not None:
            output_path.unlink(missing_ok=True)
        logger.exception("Échec de la suppression de l'arrière-plan.")
        return jsonify(
            status="error",
            code="PROCESSING_FAILED",
            message="Le traitement a échoué. Réessayez avec une autre image.",
        ), 500


@media_bp.app_errorhandler(RequestEntityTooLarge)
def handle_file_too_large(error):
    max_size = current_app.config["MAX_CONTENT_LENGTH"] // (1024 * 1024)
    return jsonify(
        status="error",
        code="FILE_TOO_LARGE",
        message=f"Le fichier est trop volumineux. La taille maximale autorisée est de {max_size} Mo.",
    ), 413
