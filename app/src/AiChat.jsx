import React, { useState } from "react";
import "./AIChat.css";

function AIChat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const askAI = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setError("");
    setAnswer("");

    try {
      const response = await fetch(
        `http://localhost:8080/ai/ask?question=${encodeURIComponent(question)}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch response");
      }

      const data = await response.text();
      setAnswer(data);
    } catch (err) {
      setError("Error connecting to AI service.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-container">
      <h2 className="ai-title">🤖 AI Chat</h2>

      <textarea
        placeholder="Ask something..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        className="ai-textarea"
      />

      <button onClick={askAI} className="ai-button">
        Ask AI
      </button>

      {loading && <p className="ai-loading">⏳ Thinking...</p>}
      {error && <p className="ai-error">{error}</p>}

      {answer && (
        <div className="ai-response">
          <h4>Response:</h4>
          <p>{answer}</p>
        </div>
      )}
    </div>
  );
}

export default AIChat;
