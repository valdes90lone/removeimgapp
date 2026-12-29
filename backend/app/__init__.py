from flask import Flask, jsonify
from flask_cors import CORS
from config import Config
from .routes.health import health_bp
from .routes.media import media_bp


def create_app() -> Flask:
    app = Flask(__name__)
    app.config.from_object(Config)

    app.config["UPLOAD_FOLDER"].mkdir(parents=True, exist_ok=True)
    app.config["OUTPUT_FOLDER"].mkdir(parents=True, exist_ok=True)

    CORS(
        app,
        resources={
            r"/api/*": {"origins": app.config["FRONTEND_ORIGIN"]}
        },
    )

    app.register_blueprint(health_bp, url_prefix="/api")
    app.register_blueprint(media_bp, url_prefix="/api")

    @app.errorhandler(404)
    def handle_not_found(error):
        if not __import__("flask").request.path.startswith("/api/"):
            return error
        return jsonify(
            status="error",
            code="ROUTE_NOT_FOUND",
            message="Cette route API n'existe pas.",
        ), 404

    return app
