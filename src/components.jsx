import React, { useState } from "react";
import { Alert } from "@openai/apps-sdk-ui/components/Alert";
import { Button as SDKButton } from "@openai/apps-sdk-ui/components/Button";
import { EmptyMessage } from "@openai/apps-sdk-ui/components/EmptyMessage";
import { ArrowUpRight, ChevronRight, Globe } from "@openai/apps-sdk-ui/components/Icon";
import { LoadingIndicator } from "@openai/apps-sdk-ui/components/Indicator";
import { TextLink } from "@openai/apps-sdk-ui/components/TextLink";

const copy = {
  en: {
    topics: "Health topics",
    explore: "Explore health topics",
    choose: "Choose a topic to learn more.",
    empty: "No topics are available.",
    loadingTopics: "Loading topics…",
    more: "See more topics",
    topic: "Health topic",
    source: "Source: MyHealthfinder, U.S. Department of Health and Human Services",
    updated: "Updated",
    read: "Read the official article",
    ask: "Ask about this topic",
    back: "Back to topics",
    unavailable: "Topic unavailable",
    unavailableHelp: "This topic is unavailable in English. Choose another topic or ask for a different language.",
    status: "Topic status",
    loading: "Loading health information…",
    error: "We couldn’t load this topic",
    errorHelp: "Please try again in a moment.",
    retry: "Try again",
  },
  es: {
    topics: "Temas de salud",
    explore: "Explore temas de salud",
    choose: "Elija un tema para obtener más información.",
    empty: "No hay temas disponibles.",
    loadingTopics: "Cargando temas…",
    more: "Ver más temas",
    topic: "Tema de salud",
    source: "Fuente: MyHealthfinder, Departamento de Salud y Servicios Humanos de EE. UU.",
    updated: "Actualizado",
    read: "Leer el artículo oficial",
    ask: "Preguntar sobre este tema",
    back: "Volver a los temas",
    unavailable: "Tema no disponible",
    unavailableHelp: "Este tema no está disponible en español. Puede elegir otro tema o pedir la versión en inglés.",
    status: "Estado del tema",
    loading: "Cargando información de salud…",
    error: "No pudimos cargar este tema",
    errorHelp: "Vuelva a intentarlo en un momento.",
    retry: "Intentar de nuevo",
  },
};

const logoUrl = "https://odphp.health.gov/themes/custom/healthfinder/images/MyHF.svg";

export function Card({ children, label, language }) {
  const [logoUnavailable, setLogoUnavailable] = useState(false);

  return (
    <section className="mhf-card" aria-label={label} lang={language}>
      <div className="mhf-card-inner">
        <div className="mhf-card-header">
          {logoUnavailable ? (
            <span className="mhf-logo-fallback">MyHealthfinder</span>
          ) : (
            <div className="mhf-logo-frame">
              <img className="mhf-logo" src={logoUrl} alt="MyHealthfinder" onError={() => setLogoUnavailable(true)} />
            </div>
          )}
        </div>
        <div className="mhf-card-content">{children}</div>
      </div>
    </section>
  );
}

export function Button({ variant = "primary", className = "", ...props }) {
  const secondary = variant === "secondary";
  return (
    <SDKButton
      color={secondary ? "secondary" : "primary"}
      variant={secondary ? "outline" : "solid"}
      size="2xl"
      className={`mhf-button ${className}`}
      {...props}
    />
  );
}

function LoadingStatus({ children }) {
  return (
    <div className="mhf-loading" role="status">
      <LoadingIndicator className="mhf-spinner" size={18} aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

function RetryButton({ children, onRetry }) {
  return <Button variant="secondary" onClick={onRetry}>{children}</Button>;
}

/** The caller supplies presentation-ready topics and event handlers. */
export function TopicListCard({
  topics = [],
  onSelect,
  onMore,
  loading = false,
  error,
  onRetry,
  language = "en",
}) {
  const labels = copy[language] ?? copy.en;

  return (
    <Card label={labels.topics} language={language}>
      <h2 className="mhf-title" tabIndex={-1}>{labels.explore}</h2>
      {topics.length > 0 && onSelect && <p className="mhf-intro">{labels.choose}</p>}
      {topics.length > 0 && (
        <ul className="mhf-list" role="list">
          {topics.map((topic) => (
            <li key={topic.topicId}>
              {onSelect ? (
                <SDKButton
                  className="mhf-row"
                  color="secondary"
                  variant="ghost"
                  pill={false}
                  block
                  size="2xl"
                  data-topic-id={topic.topicId}
                  onClick={() => onSelect(topic)}
                >
                  <span>{topic.title}</span>
                  <ChevronRight aria-hidden="true" />
                </SDKButton>
              ) : (
                <span className="mhf-row-label">{topic.title}</span>
              )}
            </li>
          ))}
        </ul>
      )}
      {loading && <LoadingStatus>{labels.loadingTopics}</LoadingStatus>}
      {!loading && error && (
        <Alert
          className="mhf-list-alert"
          color="danger"
          variant="soft"
          description={error}
          actionsPlacement="bottom"
          actions={onRetry && <RetryButton onRetry={onRetry}>{labels.retry}</RetryButton>}
        />
      )}
      {!loading && !error && topics.length === 0 && (
        <EmptyMessage fill="none" className="mhf-empty">
          <EmptyMessage.Title>{labels.empty}</EmptyMessage.Title>
        </EmptyMessage>
      )}
      {onMore && !error && (!loading || topics.length > 0) && (
        <div className="mhf-actions">
          <Button
            variant="secondary"
            aria-disabled={loading}
            onClick={loading ? undefined : onMore}
          >
            {labels.more}
          </Button>
        </div>
      )}
    </Card>
  );
}

export function TopicDetailCard({ topic, onBack, onAsk, language = "en" }) {
  if (!topic) return null;
  const labels = copy[language] ?? copy.en;

  return (
    <Card label={topic.title} language={language}>
      <p className="mhf-eyebrow">{labels.topic}</p>
      <h2 className="mhf-title" tabIndex={-1}>{topic.title}</h2>
      <p className="mhf-meta">
        {labels.source}
        {topic.lastUpdated && <span>{labels.updated} {topic.lastUpdated}</span>}
      </p>
      {topic.sourceUrl && (
        <TextLink className="mhf-source" href={topic.sourceUrl} forceExternal>
          {labels.read} <ArrowUpRight aria-hidden="true" />
        </TextLink>
      )}
      {(onAsk || onBack) && (
        <div className="mhf-actions">
          {onAsk && <Button onClick={() => onAsk(topic)}>{labels.ask}</Button>}
          {onBack && <Button variant="secondary" onClick={onBack}>{labels.back}</Button>}
        </div>
      )}
    </Card>
  );
}

export function UnavailableCard({ language = "en", onBack }) {
  const labels = copy[language] ?? copy.en;

  return (
    <Card label={labels.unavailable} language={language}>
      <EmptyMessage fill="none" className="mhf-empty">
        <EmptyMessage.Icon><Globe aria-hidden="true" /></EmptyMessage.Icon>
        <EmptyMessage.Title>
          <h2 className="mhf-title" tabIndex={-1}>{labels.unavailable}</h2>
        </EmptyMessage.Title>
        <EmptyMessage.Description>{labels.unavailableHelp}</EmptyMessage.Description>
        {onBack && (
          <EmptyMessage.ActionRow>
            <Button variant="secondary" onClick={onBack}>{labels.back}</Button>
          </EmptyMessage.ActionRow>
        )}
      </EmptyMessage>
    </Card>
  );
}

export function StateCard({ type = "loading", onRetry, language = "en" }) {
  const labels = copy[language] ?? copy.en;

  return (
    <Card label={labels.status} language={language}>
      {type === "loading" ? (
        <LoadingStatus>{labels.loading}</LoadingStatus>
      ) : (
        <Alert
          color="danger"
          variant="outline"
          title={<h2 className="mhf-title" tabIndex={-1}>{labels.error}</h2>}
          description={labels.errorHelp}
          actionsPlacement="bottom"
          actions={onRetry && <RetryButton onRetry={onRetry}>{labels.retry}</RetryButton>}
        />
      )}
    </Card>
  );
}
