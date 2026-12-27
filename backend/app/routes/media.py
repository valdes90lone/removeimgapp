from flask import Blueprint, jsonify, request, send_from_directory
from app.utils.validators import valid_file
from app.services.remove import remove
from config import BASE_DIR

media_bp = Blueprint("media", __name__)

@media_bp.post("/remove-background")
def remove_background():
    # TODO: validation du fichier et délégation aux services image/GIF.
    if "file" not in request.files : 
        return jsonify(
           status="error", code="NO_FILE", message="Aucun fichier reçu.", 
        ),400
    file = request.files["file"]
    output = fr"{BASE_DIR}/outputs"
    check_file = valid_file(file)
    print(check_file)
    if check_file["status"] == 200 :
        file_format = check_file["format"]
        remove_operation = remove(file_format, file)
        return send_from_directory(output, str(remove_operation))
        
    return jsonify(code = "ERROR")

    

    
    
