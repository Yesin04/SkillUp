import { useState } from "react";
import PageHeader from "../components/PageHeader";
import Loading from "../components/Loading";
import ErrorMessage from "../components/ErrorMessage";
import { askAssistant } from "../services/aiService";

const EXAMPLES = [
  "Quelle est la différence entre props et state en React ?",
  "Quel est le rôle des dépendances dans useEffect ?",
  "Pourquoi faut-il une clé (key) dans une liste React ?",
];

export default function Assistant() {
  const [question, setQuestion] = useState("");
  const [lastQuestion, setLastQuestion] = useState(""); // question réellement envoyée (pour "Réessayer")
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function sendQuestion(text) {
    setLoading(true);
    setError("");
    setAnswer("");
    setLastQuestion(text);
    try {
      const result = await askAssistant(text);
      setAnswer(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false); // exécuté dans tous les cas : réactive le bouton
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    const text = question.trim();
    if (!text || loading) return; // pas de question vide, pas de double envoi
    sendQuestion(text);
  }

  return (
    <>
      <PageHeader
        title="Assistant pédagogique IA"
        subtitle="Posez une question de programmation ou de cours et recevez une explication claire."
      />

      <div className="assistant">
        <form className="card assistant__form" onSubmit={handleSubmit}>
          <label htmlFor="question">Votre question</label>
          <textarea
            id="question"
            className="input"
            rows="4"
            placeholder="Ex. Quelle est la différence entre props et state en React ?"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
          />

          <div className="assistant__examples">
            <span>Essayez :</span>
            {EXAMPLES.map((example) => (
              <button type="button" key={example} className="chip" onClick={() => setQuestion(example)}>
                {example}
              </button>
            ))}
          </div>

          <button type="submit" className="btn btn--primary" disabled={loading || question.trim() === ""}>
            {loading ? "L'assistant réfléchit..." : "Poser la question"}
          </button>
        </form>

        {loading && <Loading message="L'assistant réfléchit..." />}

        {error && <ErrorMessage message={error} onRetry={() => sendQuestion(lastQuestion)} />}

        {answer && (
          <div className="card answer">
            <p className="answer__question">{lastQuestion}</p>
            <div className="answer__label">Réponse de l'assistant</div>
            <div className="answer__text">{answer}</div>
          </div>
        )}
      </div>
    </>
  );
}
