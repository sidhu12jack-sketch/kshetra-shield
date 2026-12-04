from app import app


def client():
    app.config.update(TESTING=True)
    return app.test_client()


def test_health():
    response = client().get("/api/health")
    assert response.status_code == 200
    assert response.get_json() == {"status": "ok", "application": "Kshetra Shield"}


def test_valid_https_url():
    response = client().post("/api/check-url", json={"url": "https://example.com"})
    assert response.status_code == 200
    assert response.get_json()["status"] == "Safe"


def test_suspicious_url():
    response = client().post(
        "/api/check-url",
        json={"url": "http://example-login-free.com"},
    )
    assert response.status_code == 200
    data = response.get_json()
    assert data["status"] == "Suspicious"
    assert data["risk_score"] >= 30


def test_invalid_urls():
    for payload in (None, {}, {"url": ""}, {"url": "ftp://example.com"}, {"url": "localhost"}):
        response = client().post("/api/check-url", json=payload)
        assert response.status_code == 400
