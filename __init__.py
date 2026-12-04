import os

from flask import Flask
from flask_cors import CORS

from .routes import api


def create_app(test_config=None):
    app = Flask(__name__)
    app.config.from_mapping(
        MAX_CONTENT_LENGTH=16 * 1024,
        SECRET_KEY=os.getenv("SECRET_KEY", "development-only-key"),
    )

    if test_config:
        app.config.update(test_config)

    origin = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")
    CORS(app, resources={r"/api/*": {"origins": origin}})
    app.register_blueprint(api)

    return app
