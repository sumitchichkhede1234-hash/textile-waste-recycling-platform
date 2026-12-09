
import { useState, useRef, useEffect } from "react";
import "./TextileChatbot.css";

const API_URL = "https://textile-waste-recycling-platform.onrender.com/api/ai-chat/chat";

function TextileChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "model",
      text: "Hi! 👋 I'm TextileLoop AI Assistant. Ask me anything about textile recycling or how to use the platform!",
    },
  ]);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, isOpen]);

  const sendMessage = async () => {
    const message = input.trim();

    if (!message || loading) return;

    const updatedMessages = [
      ...messages,
      { role: "user", text: message },
    ];

    setMessages(updatedMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const history = updatedMessages
        .slice(1, -1)
        .map((item) => ({
          role: item.role,
          text: item.text,
        }));

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message,
          history,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setMessages((prev) => [
        ...prev,
        { role: "model", text: data.reply },
      ]);
    } catch (err) {
      setError(
        err.message || "Could not connect to AI assistant."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="textile-chatbot">
      {isOpen && (
        <div className="textile-chat-window">
          <div className="textile-chat-header">
            <div>
              <h3>♻ TextileLoop AI</h3>
              <span>Smart Recycling Assistant</span>
            </div>

            <button
              className="textile-chat-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="textile-chat-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`textile-chat-message ${
                  msg.role === "user" ? "user-message" : "ai-message"
                }`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <div className="textile-chat-message ai-message">
                TextileLoop AI is thinking...
              </div>
            )}

            {error && (
              <div className="textile-chat-error">
                {error}
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          <div className="textile-chat-input-area">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about textile recycling..."
              rows={1}
              disabled={loading}
            />

            <button
              onClick={sendMessage}
              disabled={loading || !input.trim()}
            >
              ➤
            </button>
          </div>

          <div className="textile-chat-footer">
            Powered by Gemini AI
          </div>
        </div>
      )}

      <button
        className="textile-chat-toggle"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Open TextileLoop AI assistant"
      >
        {isOpen ? "×" : "♻"}
      </button>
    </div>
  );
}

export default TextileChatbot;
