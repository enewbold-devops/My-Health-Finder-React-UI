import "./kit.css";
import "./preview.css";
import React, { StrictMode, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { Button } from "@openai/apps-sdk-ui/components/Button";
import { Globe, Menu, Moon } from "@openai/apps-sdk-ui/components/Icon";
import { Switch } from "@openai/apps-sdk-ui/components/Switch";
import { TransitionGroup } from "@openai/apps-sdk-ui/components/Transition";
import { StateCard, TopicDetailCard, TopicListCard, UnavailableCard } from "./components.jsx";

const topics = [
  { topicId: "demo-1", en: "Blood pressure screening", es: "Pruebas de presión arterial" },
  { topicId: "demo-2", en: "Vaccines for adults", es: "Vacunas para adultos" },
  { topicId: "demo-3", en: "Physical activity", es: "Actividad física" },
  { topicId: "demo-4", en: "Healthy eating", es: "Alimentación saludable" },
  { topicId: "demo-5", en: "Getting enough sleep", es: "Dormir lo suficiente" },
];

const views = [
  ["list", "Topic list"],
  ["detail", "Topic detail"],
  ["loading", "Loading"],
  ["error", "Error"],
  ["unavailable", "Unavailable translation"],
];

const initialCount = 3;

function useMediaPreference(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);

  useEffect(() => {
    const preference = window.matchMedia(query);
    const update = () => setMatches(preference.matches);
    preference.addEventListener("change", update);
    update();
    return () => preference.removeEventListener("change", update);
  }, [query]);

  return matches;
}

function App() {
  const [view, setView] = useState("list");
  const [selectedId, setSelectedId] = useState(topics[0].topicId);
  const [visibleCount, setVisibleCount] = useState(initialCount);
  const [language, setLanguage] = useState("en");
  const [themeOverride, setThemeOverride] = useState(null);
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState(null);
  const [focusRequest, setFocusRequest] = useState(null);
  const cardStage = useRef(null);

  const systemDark = useMediaPreference("(prefers-color-scheme: dark)");
  const reducedMotion = useMediaPreference("(prefers-reduced-motion: reduce)");
  const dark = themeOverride ?? systemDark;
  const spanish = language === "es";
  const catalog = topics.map((topic) => ({ topicId: topic.topicId, title: topic[language] }));
  const selectedTopic = catalog.find((topic) => topic.topicId === selectedId);

  useEffect(() => {
    if (!pending) return;

    const timer = window.setTimeout(() => {
      setPending(null);
      if (pending.type === "more") {
        setVisibleCount(topics.length);
        setFocusRequest({ view: "list", topicId: pending.firstAddedId });
      } else {
        setView("list");
        setFocusRequest({ view: "list" });
      }
    }, 350);

    return () => window.clearTimeout(timer);
  }, [pending]);

  useEffect(() => {
    if (!focusRequest) return;

    // Wait for the SDK transition to mount the incoming card before moving focus.
    const frame = window.requestAnimationFrame(() => {
      const panel = cardStage.current.querySelector(`.preview-panel:not([inert]) [data-panel="${focusRequest.view}"]`);
      const row = focusRequest.topicId && Array.from(panel?.querySelectorAll("[data-topic-id]") ?? [])
        .find((button) => button.dataset.topicId === focusRequest.topicId);
      const target = row || panel?.querySelector(".mhf-title");
      target?.focus({ preventScroll: true });
      target?.scrollIntoView({ block: "nearest", inline: "nearest" });
    });

    return () => window.cancelAnimationFrame(frame);
  }, [focusRequest]);

  function show(nextView, focus = null) {
    setPending(null);
    setNotice("");
    setFocusRequest(focus);
    setView(nextView);
  }

  function select(topic) {
    setSelectedId(topic.topicId);
    show("detail", { view: "detail" });
  }

  function setContentLanguage(nextLanguage) {
    setPending(null);
    setFocusRequest(null);
    setNotice("");
    setLanguage(nextLanguage);
  }

  function retry() {
    show("loading");
    setPending({ type: "retry" });
  }

  const cards = {
    list: (
      <TopicListCard
        language={language}
        topics={catalog.slice(0, visibleCount)}
        loading={pending?.type === "more"}
        onSelect={select}
        onMore={visibleCount < catalog.length ? () => {
          setPending({ type: "more", firstAddedId: catalog[visibleCount].topicId });
        } : undefined}
      />
    ),
    detail: (
      <TopicDetailCard
        language={language}
        topic={selectedTopic}
        onBack={() => show("list", { view: "list", topicId: selectedId })}
        onAsk={(topic) => setNotice(spanish
          ? `Pregunta de ejemplo: «Cuéntame más sobre ${topic.title}».`
          : `Example follow-up: “Tell me more about ${topic.title}.”`)}
      />
    ),
    loading: <StateCard language={language} />,
    error: <StateCard type="error" language={language} onRetry={retry} />,
    unavailable: <UnavailableCard language={language} onBack={() => show("list", { view: "list" })} />,
  };

  return (
    <main className="showcase" data-theme={dark ? "dark" : "light"}>
      <div className="showcase-inner">
        <header className="showcase-header">
          <p className="showcase-label">MyHealthfinder / React card kit</p>
          <h1>Explore the health topic cards.</h1>
          <p>A standalone preview with sample topics. Try the same cards in English or Spanish, light or dark.</p>
        </header>

        <div className="showcase-layout">
          <aside className="preview-controls" aria-label="Preview controls">
            <nav aria-label="Card states">
              <h2>Card states</h2>
              <ul className="state-list" role="list">
                {views.map(([id, label]) => (
                  <li key={id}>
                    <Button
                      className="state-button"
                      color="secondary"
                      variant="ghost"
                      pill={false}
                      block
                      size="xl"
                      aria-current={view === id ? "true" : undefined}
                      onClick={() => show(id)}
                    >
                      {label}
                    </Button>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="preview-options">
              <div className="option-row mobile-card-state">
                <Menu aria-hidden="true" />
                <label htmlFor="preview-state">Card state</label>
                <select id="preview-state" value={view} onChange={(event) => show(event.target.value)}>
                  {views.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
                </select>
              </div>
              <div className="option-row">
                <Globe aria-hidden="true" />
                <label htmlFor="preview-language">Language</label>
                <select id="preview-language" value={language} onChange={(event) => setContentLanguage(event.target.value)}>
                  <option value="en">English</option>
                  <option value="es" lang="es">Español</option>
                </select>
              </div>
              <div className="option-row">
                <Moon aria-hidden="true" />
                <Switch checked={dark} onCheckedChange={setThemeOverride} label="Dark theme" labelPosition="start" />
              </div>
            </div>
          </aside>

          <section className="chat-stage" aria-labelledby="preview-title">
            <div className="stage-header">
              <h2 id="preview-title">Conversation preview</h2>
              <span>Sample content</span>
            </div>
            <div className="conversation" lang={language}>
              <p className="chat-prompt">
                {spanish ? "Quiero explorar información de salud." : "Help me explore health information."}
              </p>
              <div className="card-stage" ref={cardStage}>
                <TransitionGroup
                  as="div"
                  className="preview-panel"
                  enterDuration={150}
                  exitDuration={150}
                  disableAnimations={reducedMotion}
                  onEnter={(element) => { element.inert = false; }}
                  onExit={(element) => { element.inert = true; }}
                >
                  <div key={view} data-panel={view}>{cards[view]}</div>
                </TransitionGroup>
              </div>
              <p className="preview-notice" role="status">{notice}</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<StrictMode><App /></StrictMode>);
