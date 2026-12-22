from flask import Flask
from flask_cors import CORS
from config import Config
from .routes.health import health_bp
from .routes.media import media_bp

def create_app() -> Flask:
    app = Flask(__name__)
    app.config.from_object(Config)
    app.config["UPLOAD_FOLDER"].mkdir(parents=True, exist_ok=True)
    app.config["OUTPUT_FOLDER"].mkdir(parents=True, exist_ok=True)
    CORS(app, resources={r"/api/*": {"origins": app.config["FRONTEND_ORIGIN"]}})
    app.register_blueprint(health_bp, url_prefix="/api")
    app.register_blueprint(media_bp, url_prefix="/api")
    return app
