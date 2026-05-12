import { useState } from "react";
import "./App.css";

function App() {
  const [message, setMessage]   = useState("");
  const [result, setResult]     = useState(null);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  const classify = async () => {
    if (!message.trim()) return;

    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message })
      });

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError("Could not connect to the server. Make sure api.py is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">

      <div className="header">
        <h1>📧 Spam Classifier</h1>
        <p>Paste any email or message to check if it's spam</p>
      </div>

      <div className="card">
        <textarea
          className="input"
          rows={6}
          placeholder="e.g. Congratulations! You've won a free prize. Click now to claim..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          className="btn"
          onClick={classify}
          disabled={loading || !message.trim()}
        >
          {loading ? "Classifying..." : "🔍 Classify"}
        </button>
      </div>

      {error && (
        <div className="result error-box">
          <p>{error}</p>
        </div>
      )}

      {result && (
        <div className={`result ${result.prediction === "spam" ? "spam-box" : "ham-box"}`}>
          <h2>
            {result.prediction === "spam" ? "🚨 SPAM detected!" : "✅ Looks like Ham"}
          </h2>

          <div className="confidence-row">
            <div className="confidence-item">
              <span className="label">Ham</span>
              <span className="value">{result.ham_confidence}%</span>
            </div>
            <div className="confidence-item">
              <span className="label">Spam</span>
              <span className="value">{result.spam_confidence}%</span>
            </div>
          </div>

          {/* Progress bar */}
          <div className="bar-track">
            <div
              className="bar-fill"
              style={{ width: `${result.spam_confidence}%` }}
            />
          </div>
          <div className="bar-labels">
            <span>Ham</span>
            <span>Spam</span>
          </div>

        </div>
      )}

      <footer>
        Built with Naive Bayes + TF-IDF · Trained on SMS Spam Collection dataset
      </footer>

    </div>
  );
}

export default App;