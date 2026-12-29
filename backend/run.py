from dotenv import load_dotenv

# Load environment variables before importing the app and its Config class.
load_dotenv()

from app import create_app

app = create_app()


if __name__ == "__main__":
    app.run(
        host=app.config["HOST"],
        port=app.config["PORT"],
        debug=app.config["DEBUG"],
    )
