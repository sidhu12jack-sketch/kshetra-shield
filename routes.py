from flask import Blueprint, jsonify, request

from .checker import analyze_url


api = Blueprint("api", __name__, url_prefix="/api")


@api.get("/health")
def health():
    return jsonify({"status": "ok", "application": "Kshetra Shield"})


@api.post("/check-url")
def check_url():
    if not request.is_json:
        return jsonify({"success": False, "error": "Please provide a valid URL."}), 400

    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"success": False, "error": "Please provide a valid URL."}), 400

    result = analyze_url(data.get("url"))
    if not result["success"]:
        return jsonify(result), 400

    return jsonify(result)
