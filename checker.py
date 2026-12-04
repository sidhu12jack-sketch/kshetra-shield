import ipaddress
import re
from urllib.parse import unquote, urlparse

from .config import RULE_SCORES, SUSPICIOUS_THRESHOLD


SUSPICIOUS_KEYWORDS = {
    "login", "free", "click", "update", "verify", "secure",
    "account", "password", "reward", "bonus", "bank",
}

URL_SHORTENERS = {
    "bit.ly", "tinyurl.com", "t.co", "goo.gl", "is.gd",
    "buff.ly", "ow.ly", "rebrand.ly", "cutt.ly",
}


def normalize_url(value):
    if not isinstance(value, str):
        return None

    value = value.strip()
    if not value or len(value) > 2048:
        return None

    if "://" not in value:
        value = "https://" + value

    try:
        parsed = urlparse(value)
    except ValueError:
        return None

    if parsed.scheme not in ("http", "https"):
        return None
    if not parsed.hostname:
        return None
    if parsed.username or parsed.password:
        return None
    if any(char.isspace() for char in value):
        return None

    hostname = parsed.hostname.lower().rstrip(".")
    if hostname in ("localhost", "127.0.0.1") or hostname.endswith(".localhost"):
        return None

    try:
        parsed.port
    except ValueError:
        return None

    return parsed._replace(
        netloc=hostname + (f":{parsed.port}" if parsed.port not in (None, 80, 443) else "")
    ).geturl()


def _is_ip_address(hostname):
    try:
        ipaddress.ip_address(hostname)
        return True
    except ValueError:
        return False


def analyze_url(url):
    normalized = normalize_url(url)
    if normalized is None:
        return {
            "success": False,
            "error": "Please provide a valid URL.",
        }

    parsed = urlparse(normalized)
    hostname = parsed.hostname.lower().rstrip(".")
    path_and_query = f"{parsed.path} {parsed.query}".lower()
    decoded = unquote(path_and_query).lower()
    score = 0
    indicators = []

    hostname_text = re.sub(r"[-_.]", " ", hostname)
    hostname_keywords = sorted(SUSPICIOUS_KEYWORDS.intersection(hostname_text.split()))
    if hostname_keywords:
        score += RULE_SCORES["suspicious_hostname_keyword"]
        indicators.append("Suspicious keyword detected in hostname")

    path_keywords = sorted(
        keyword for keyword in SUSPICIOUS_KEYWORDS
        if re.search(rf"(^|[^a-z]){re.escape(keyword)}([^a-z]|$)", decoded)
    )
    if path_keywords:
        score += RULE_SCORES["suspicious_path_keyword"]
        indicators.append("Suspicious keyword detected in path or query")

    if _is_ip_address(hostname):
        score += RULE_SCORES["ip_address"]
        indicators.append("IP-address-based hostname")

    if hostname in URL_SHORTENERS:
        score += RULE_SCORES["url_shortener"]
        indicators.append("URL shortener detected")

    labels = hostname.split(".")
    if len(labels) > 4:
        score += RULE_SCORES["excessive_subdomains"]
        indicators.append("Excessive subdomains detected")

    if parsed.scheme == "http":
        score += RULE_SCORES["http_scheme"]
        indicators.append("HTTP connection detected")

    if "%" in (parsed.path + parsed.query) or re.search(r"&#?[a-zA-Z0-9]+;", parsed.path + parsed.query):
        score += RULE_SCORES["suspicious_encoding"]
        indicators.append("Suspicious URL encoding detected")

    score = min(score, 100)
    status = "Suspicious" if score >= SUSPICIOUS_THRESHOLD else "Safe"
    message = (
        "Potentially risky URL patterns were detected."
        if status == "Suspicious"
        else "No suspicious patterns detected by the current rule-based checks."
    )

    return {
        "success": True,
        "url": normalized,
        "status": status,
        "risk_score": score,
        "indicators": indicators,
        "message": message,
    }
