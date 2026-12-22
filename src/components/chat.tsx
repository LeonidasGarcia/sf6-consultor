"use client";

import { useChat } from "@ai-sdk/react";
import type { UIMessage } from "ai";
import { useEffect, useRef, useState } from "react";
import { Markdown } from "./markdown.tsx";
import styles from "./chat.module.css";

// UI copy is Spanish for now; see docs/decisions.md.
const copy = {
  title: "SF6 Consultor",
  tagline: "Frame data y mecánicas de Street Fighter 6, con datos reales y fuentes.",
  placeholder: "Pregunta sobre un movimiento, un castigo o una mecánica…",
  send: "Preguntar",
  searching: "Consultando los datos…",
  error: "No se pudo responder (el modelo puede estar saturado). Inténtalo de nuevo en unos segundos.",
  retry: "Reintentar",
  suggestionsTitle: "Prueba con una pregunta",
  tools: {
    get_move: "Movimiento",
    search_moves: "Búsqueda de movimientos",
    get_character: "Personaje",
    find_punishes: "Castigos",
    get_mechanic: "Mecánica",
  } as Record<string, string>,
};

const suggestions = [
  "¿Es seguro el 2HP de Juri en bloqueo?",
  "¿Cómo castigo el Shinku Hadoken de Ryu?",
  "¿Cuánta barra cuesta escapar de un agarre?",
  "¿Cuál es el movimiento más rápido de Ken?",
];

export function Chat({
  id,
  initialMessages,
  onSaved,
}: {
  id: string;
  initialMessages: UIMessage[];
  onSaved: () => void;
}) {
  const [input, setInput] = useState("");
  const { messages, sendMessage, regenerate, status, error } = useChat({ id, messages: initialMessages, onFinish: onSaved });
  const busy = status === "submitted" || status === "streaming";
  const bottom = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottom.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, status]);

  const ask = (text: string) => {
    if (!text.trim() || busy) return;
    sendMessage({ text });
    setInput("");
  };

  return (
    <div className={styles.shell}>
      <main className={styles.feed}>
        {messages.length === 0 && (
          <section className={styles.welcome}>
            <h2>{copy.tagline}</h2>
            <p>{copy.suggestionsTitle}</p>
            <div className={styles.chips}>
              {suggestions.map((text) => (
                <button key={text} onClick={() => ask(text)}>
                  {text}
                </button>
              ))}
            </div>
          </section>
        )}

        {messages.map((message) => (
          <article key={message.id} className={message.role === "user" ? styles.user : styles.assistant}>
            {message.parts.map((part, i) => {
              if (part.type === "text") {
                return message.role === "user" ? (
                  <p key={i}>{part.text}</p>
                ) : (
                  <Markdown key={i}>{part.text}</Markdown>
                );
              }
              if (part.type.startsWith("tool-")) {
                const name = part.type.slice("tool-".length);
                return (
                  <span key={i} className={styles.tool}>
                    {copy.tools[name] ?? name}
                  </span>
                );
              }
              return null;
            })}
          </article>
        ))}

        {status === "submitted" && <p className={styles.thinking}>{copy.searching}</p>}

        {error && (
          <div role="alert" className={styles.error}>
            <p>{copy.error}</p>
            <button onClick={() => regenerate()}>{copy.retry}</button>
          </div>
        )}
        <div ref={bottom} />
      </main>

      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          ask(input);
        }}
      >
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={copy.placeholder}
          aria-label={copy.placeholder}
        />
        <button disabled={busy || !input.trim()}>{copy.send}</button>
      </form>
    </div>
  );
}
