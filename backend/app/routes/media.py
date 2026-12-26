from flask import Blueprint, jsonify, request
from app.utils.validators import valid_file
from app.services.remove import remove


media_bp = Blueprint("media", __name__)

@media_bp.post("/remove-background")
def remove_background():
    # TODO: validation du fichier et délégation aux services image/GIF.
    if "file" not in request.files : 
        return jsonify(
           status="error", code="NO_FILE", message="Aucun fichier reçu.", 
        )
    file = request.files["file"]
    check_file = valid_file(file)
    if check_file["status"] == 200 :
        file_format = check_file["format"]
        remove(file_format, file)
        return jsonify(
            message = "Arrière plan supprimé",
            code= 200,
            status = "success"
        )
    return jsonify(code = "ERROR")

    

    
    
