import "./kit.css";
import "./preview.css";
import { StrictMode } from "react";
import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  TopicListCard,
  TopicDetailCard,
  UnavailableCard,
  StateCard,
} from "./components.jsx";

// Preview content only. The official topic IDs and source URLs come from the MCP server.
const sampleTopics = [
  { topicId: "demo-1", title: "Blood pressure screening" },
  { topicId: "demo-2", title: "Vaccines for adults" },
  { topicId: "demo-3", title: "Physical activity" },
];
function App() {
  const [view, setView] = useState("list");
  const [topic, setTopic] = useState(sampleTopics[0]);
  const [notice, setNotice] = useState("");
  const [darkChat, setDarkChat] = useState(false);
  function select(item) {
    setTopic(item);
    setView("detail");
    setNotice("");
  }
  return (
    <main className="showcase">
      <header>
        <div className="overline">
          DESIGN EXPLORATION <span> / </span> REACT CARD KIT
        </div>
        <h1>
          Health information,
          <br />
          <em>made approachable.</em>
        </h1>
        <p>
          A conversation-first component kit inspired by MyHealthfinder. Explore
          the cards and their states below.
        </p>
        <div className="sample-notice">
          Preview only · Example titles are not personalized recommendations.
        </div>
      </header>
      <div className="workspace">
        <aside>
          <p className="aside-label">COMPONENT LIBRARY</p>
          <h2>Card states</h2>
          <p>
            Small, focused interactions for health information in conversation.
          </p>
          <nav aria-label="Preview card states">
            {[
              ["list", "01", "Topic list"],
              ["detail", "02", "Topic detail"],
              ["loading", "03", "Loading"],
              ["error", "04", "Error"],
              ["unavailable", "05", "Unavailable translation"],
            ].map(([id, n, label]) => (
              <button
                key={id}
                className={view === id ? "active" : ""}
                onClick={() => {
                  setView(id);
                  setNotice("");
                }}
              >
                <span>{n}</span>
                {label}
              </button>
            ))}
          </nav>
          <div className="aside-note">
            <strong>Designed for trust</strong>
            <p>
              Clear source attribution, accessible controls, and a direct path
              to the original article.
            </p>
          </div>
        </aside>
        <section className="preview">
          <div className="preview-head">
            <div>
              <span className="preview-kicker">LIVE PREVIEW</span>
              <h2>
                {
                  {
                    list: "Topic list",
                    detail: "Topic detail",
                    loading: "Loading state",
                    error: "Error state",
                    unavailable: "Unavailable translation",
                  }[view]
                }
              </h2>
            </div>
            <button
              type="button"
              className="theme-toggle"
              aria-pressed={darkChat}
              onClick={() => setDarkChat(!darkChat)}
            >
              {darkChat ? "Switch to light chat" : "Preview dark chat"}
            </button>
          </div>
          <div className={`chat-stage${darkChat ? " chat-stage--dark" : ""}`}>
            <div className="chat-label">CHATGPT CONVERSATION</div>
            <div className="bubble">
              Help me explore trusted health information.
            </div>
            <div className="app-label">
              <span className="app-icon">✳</span> My Health Finder{" "}
              <span>·</span> Preview
            </div>
            <div className="widget">
              {view === "list" && (
                <TopicListCard
                  topics={sampleTopics}
                  onSelect={select}
                  onMore={() =>
                    setNotice(
                      "In an integrated app, this would load the next catalog page.",
                    )
                  }
                />
              )}
              {view === "detail" && (
                <TopicDetailCard
                  topic={topic}
                  onBack={() => setView("list")}
                  onAsk={() =>
                    setNotice(
                      "In an integrated app, this would ask ChatGPT about the selected topic.",
                    )
                  }
                />
              )}
              {view === "loading" && <StateCard />}
              {view === "error" && (
                <StateCard
                  type="error"
                  onRetry={() =>
                    setNotice("Retry is connected by the host application.")
                  }
                />
              )}{" "}
              {view === "unavailable" && (
                <UnavailableCard language="es" onBack={() => setView("list")} />
              )}
            </div>
            {notice && (
              <p className="notice" role="status">
                {notice}
              </p>
            )}
            <p className="chat-followup">
              Choose a topic to explore, or ask a question in the conversation.
            </p>
          </div>
          <p className="caption">
            A standalone preview of reusable React components. Connect them to
            live tool results before use.
          </p>
        </section>
      </div>
      <footer>
        <span>MYHEALTHFINDER · CARD KIT</span>
        <span>Designed for useful conversations.</span>
      </footer>
    </main>
  );
}
createRoot(document.getElementById("root")).render(<App />);
