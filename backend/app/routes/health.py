from flask import Blueprint, jsonify

health_bp = Blueprint("health", __name__)

@health_bp.get("/health")
@health_bp.get("/")
def health():
    return jsonify(status="success", message="RemoveImgApp API is running")
