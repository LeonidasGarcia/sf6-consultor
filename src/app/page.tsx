"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import styles from "./page.module.css";

// UI copy is Spanish for now; see docs/decisions.md.
const copy = {
  title: "SF6 Consultor",
  placeholder: "Ej: ¿es seguro el 2HP de Juri en bloqueo?",
  send: "Preguntar",
  searching: "Consultando datos…",
};

export default function Home() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, error } = useChat();
  const busy = status === "submitted" || status === "streaming";

  return (
    <main className={styles.chat}>
      <h1>{copy.title}</h1>

      {messages.map((message) => (
        <article key={message.id} className={message.role === "user" ? styles.question : undefined}>
          {message.parts.map((part, i) => {
            if (part.type === "text") return <p key={i}>{part.text}</p>;
            if (part.type.startsWith("tool-") && "input" in part && "output" in part) {
              return (
                <details key={i}>
                  <summary>{part.type.slice("tool-".length)}</summary>
                  <pre>{JSON.stringify({ input: part.input, output: part.output }, null, 2)}</pre>
                </details>
              );
            }
            return null;
          })}
        </article>
      ))}

      {busy && <p>{copy.searching}</p>}
      {error && <p role="alert">{error.message}</p>}

      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (!input.trim() || busy) return;
          sendMessage({ text: input });
          setInput("");
        }}
      >
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={copy.placeholder}
          aria-label={copy.placeholder}
        />
        <button disabled={busy}>{copy.send}</button>
      </form>
    </main>
  );
}
