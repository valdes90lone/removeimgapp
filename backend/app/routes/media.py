from flask import Blueprint, jsonify

media_bp = Blueprint("media", __name__)

@media_bp.post("/remove-background")
def remove_background():
    # TODO: validation du fichier et délégation aux services image/GIF.
    return jsonify(status="error", code="NOT_IMPLEMENTED", message="Le traitement sera implémenté dans une prochaine étape."), 501
