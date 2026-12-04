import { FormEvent, useState } from "react";
import { checkUrl } from "../services/api";
import type { CheckResult } from "../types";

export default function UrlChecker() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<CheckResult | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);
    try {
      setResult(await checkUrl(url));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to check this URL.");
    } finally {
      setLoading(false);
    }
  }

  function clear() {
    setUrl("");
    setError("");
    setResult(null);
  }

  return (
    <section className="checker" id="checker" aria-labelledby="checker-title">
      <div className="checker-heading">
        <div>
          <span className="eyebrow">URL Security Checker</span>
          <h2 id="checker-title">Check a link before you trust it</h2>
        </div>
        <span className="live-badge"><i /> Rule-based engine</span>
      </div>

      <form onSubmit={handleSubmit}>
        <label htmlFor="url-input">Website URL</label>
        <div className="input-row">
          <input
            id="url-input"
            type="text"
            value={url}
            onChange={(event) => setUrl(event.target.value)}
            placeholder="https://example.com"
            autoComplete="url"
          />
          <button className="button primary" type="submit" disabled={loading}>
            {loading ? "Checking..." : "Check URL"}
          </button>
          <button className="button secondary" type="button" onClick={clear}>Clear</button>
        </div>
        <p className="input-hint">Example: https://farmer-services.example</p>
      </form>

      {error && <div className="result error-result" role="alert">{error}</div>}

      {result && (
        <div className={`result ${result.status.toLowerCase()}`} role="status">
          <div className="result-icon" aria-hidden="true">
            {result.status === "Safe" ? "✓" : "!"}
          </div>
          <div className="result-content">
            <span className="result-label">{result.status}</span>
            <h3>{result.message}</h3>
            {result.indicators.length > 0 && (
              <ul>
                {result.indicators.map((indicator) => <li key={indicator}>{indicator}</li>)}
              </ul>
            )}
          </div>
          <div className="risk-score">
            <strong>{result.risk_score}</strong>
            <span>Risk score</span>
          </div>
        </div>
      )}
      <p className="disclaimer">
        Results are based on configured patterns and do not guarantee that a URL is safe or malicious.
      </p>
    </section>
  );
}
