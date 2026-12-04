import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Feather, Send, Sparkles, BookOpen } from "lucide-react";
import "./App.css";

const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

const suggestions = [
  "I am confused about my responsibilities.",
  "I feel jealous of my successful friends.",
  "How can I resolve a conflict peacefully?",
  "How can I overcome arrogance?",
];

function App() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [latency, setLatency] = useState(null);

  async function askKrishna(query = question) {
    if (query.trim().length < 3 || loading) return;

    setQuestion(query);
    setLoading(true);
    setError("");
    setResponse(null);
    setLatency(null);

    const start = performance.now();

    try {
      const res = await fetch(`${API_URL}/ask-krishna`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ question: query.trim() }),
      });

      if (!res.ok) {
        throw new Error("Unable to generate guidance.");
      }

      const data = await res.json();

      setResponse(data);
      setLatency(
        ((performance.now() - start) / 1000).toFixed(2)
      );
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="navbar">
        <div className="brand">
          <Feather size={30} />
          <div>
            <h2>PaapPunyaAI</h2>
            <span>Ancient Wisdom. Modern Intelligence.</span>
          </div>
        </div>
        <span className="version">KrishnaAI · v1.0</span>
      </header>

      <main className="container">
        <section className="hero">
          <div className="hero-icon">
            <Feather size={48} />
          </div>

          <span className="eyebrow">
            WISDOM MEETS INTELLIGENCE
          </span>

          <h1>Find clarity in chaos.</h1>

          <p>
            Explore life's difficult decisions through
            Krishna-inspired wisdom and grounded AI guidance.
          </p>
        </section>

        <div className="suggestions">
          {suggestions.map((item) => (
            <button
              key={item}
              disabled={loading}
              onClick={() => askKrishna(item)}
            >
              <Sparkles size={16} />
              {item}
            </button>
          ))}
        </div>

        <form
          className="input-box"
          onSubmit={(e) => {
            e.preventDefault();
            askKrishna();
          }}
        >
          <textarea
            placeholder="Share your dilemma..."
            value={question}
            maxLength={2000}
            onChange={(e) => setQuestion(e.target.value)}
          />

          <div className="input-footer">
            <span>Powered by RAG</span>

            <button
              type="submit"
              disabled={loading || question.trim().length < 3}
              className="send-button"
            >
              <Send size={18} />
              {loading ? "Reflecting..." : "Seek Guidance"}
            </button>
          </div>
        </form>

        {loading && (
          <div className="loading">
            <div className="spinner" />
            Retrieving wisdom and preparing your guidance...
          </div>
        )}

        {error && <div className="error">{error}</div>}

        {response && (
          <section className="response-card">
            <div className="response-header">
              <Feather size={22} />
              <h2>Krishna-inspired Guidance</h2>
              <span>{latency}s</span>
            </div>

            <div className="markdown">
              <ReactMarkdown>
                {response.answer}
              </ReactMarkdown>
            </div>

            {response.sources?.length > 0 && (
              <div className="sources">
                <h3>
                  <BookOpen size={18} />
                  Knowledge Sources
                </h3>

                {response.sources.map((source, index) => (
                  <p key={index}>{source}</p>
                ))}
              </div>
            )}
          </section>
        )}

        <footer>
          Grounded knowledge · Thoughtful guidance ·
          Source transparency
          <p>
            AI-generated reflections, not divine or
            professional advice.
          </p>
          <p>A Trinovous AI initiative.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
