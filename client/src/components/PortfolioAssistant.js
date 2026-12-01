import { useEffect, useRef, useState } from "react";
import axios from "axios";

const welcomeMessage =
  "Hi! I'm Rupesh's AI Portfolio Assistant. 👋\n\nI can help you explore Rupesh's skills, professional experience, projects, and services.\n\nWhat would you like to know?";

const suggestedQuestions = [
  "Tell me about Rupesh.",
  "What are his technical skills?",
  "Show me his React and Node.js projects.",
  "Tell me about his work experience.",
  "What services does he offer?",
  "How can I contact him?",
  "Can I download his resume?",
];

function PortfolioAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", content: welcomeMessage },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lastMessage, setLastMessage] = useState("");
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  const sendMessage = async (text = input) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError("");
    setLastMessage(trimmed);
    setInput("");
    setMessages((current) => [
      ...current,
      { role: "user", content: trimmed },
    ]);
    setLoading(true);

    try {
      const history = messages.slice(-10).map((message) => ({
        role: message.role,
        content: message.content,
      }));
      const response = await axios.post("/api/chat", {
        message: trimmed,
        history,
      });

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content:
            response.data.message ||
            "I could not generate a response. Please try again.",
          projects: response.data.projects || [],
          resumeUrl: response.data.resumeUrl,
          contactUrl: response.data.contactUrl,
        },
      ]);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "The assistant is temporarily unavailable.",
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

  const clearConversation = () => {
    setMessages([{ role: "assistant", content: welcomeMessage }]);
    setInput("");
    setError("");
    setLastMessage("");
  };

  return (
    <div className="portfolio-assistant" aria-live="polite">
      {open && (
        <section
          className="portfolio-assistant-window"
          aria-label="Rupesh AI Portfolio Assistant"
        >
          <header className="portfolio-assistant-header">
            <div className="portfolio-assistant-title">
              <span className="portfolio-assistant-avatar" aria-hidden="true">
                <i className="ri-sparkling-2-line"></i>
              </span>
              <div>
                <h2>Rupesh AI</h2>
                <p>
                  <span aria-hidden="true"></span>
                  Assistant online
                </p>
              </div>
            </div>
            <div className="portfolio-assistant-actions">
              <button
                type="button"
                onClick={clearConversation}
                aria-label="Clear conversation"
                title="Clear conversation"
              >
                <i className="ri-delete-bin-5-line"></i>
              </button>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close chatbot"
              >
                <i className="ri-close-line"></i>
              </button>
            </div>
          </header>

          <div className="portfolio-assistant-messages">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`portfolio-assistant-message portfolio-assistant-message--${message.role}`}
              >
                <p>{message.content}</p>
                {message.projects?.map((project) =>
                  project.link ? (
                    <a
                      key={project.title}
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {project.title}
                      <i className="ri-arrow-right-up-line"></i>
                    </a>
                  ) : (
                    <span key={project.title}>{project.title}</span>
                  ),
                )}
                {message.resumeUrl && (
                  <a
                    href={message.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download resume
                    <i className="ri-download-line"></i>
                  </a>
                )}
                {message.contactUrl && (
                  <a
                    href={message.contactUrl}
                    onClick={() => setOpen(false)}
                  >
                    Go to contact section
                    <i className="ri-arrow-right-line"></i>
                  </a>
                )}
                {message.role === "assistant" &&
                  index === 0 &&
                  messages.length === 1 && (
                    <div className="portfolio-assistant-suggestions">
                      {suggestedQuestions.map((question) => (
                        <button
                          type="button"
                          key={question}
                          onClick={() => sendMessage(question)}
                        >
                          {question}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            ))}

            {loading && (
              <div
                className="portfolio-assistant-message portfolio-assistant-message--assistant portfolio-assistant-typing"
                aria-label="Assistant is typing"
              >
                <span></span>
                <span></span>
                <span></span>
              </div>
            )}

            {error && (
              <div className="portfolio-assistant-error" role="alert">
                <span>{error}</span>
                <button
                  type="button"
                  onClick={() => sendMessage(lastMessage)}
                  disabled={!lastMessage}
                >
                  Retry
                </button>
              </div>
            )}
            <div ref={messagesEndRef}></div>
          </div>

          <div className="portfolio-assistant-composer">
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleKeyDown}
              maxLength={2000}
              rows={1}
              placeholder="Ask about skills, projects, experience..."
              aria-label="Message Rupesh AI"
            />
            <button
              type="button"
              onClick={() => sendMessage()}
              disabled={!input.trim() || loading}
              aria-label="Send message"
            >
              <i className="ri-send-plane-fill"></i>
            </button>
          </div>
        </section>
      )}

      <button
        type="button"
        className={`portfolio-assistant-toggle ${open ? "is-open" : ""}`}
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Close Rupesh AI" : "Open Rupesh AI"}
        aria-expanded={open}
      >
        <i className={open ? "ri-close-line" : "ri-robot-2-line"}></i>
      </button>
    </div>
  );
}

export default PortfolioAssistant;
