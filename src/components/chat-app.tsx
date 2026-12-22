"use client";

import type { UIMessage } from "ai";
import { useCallback, useEffect, useState } from "react";
import { Chat } from "./chat.tsx";
import styles from "./chat-app.module.css";

type Summary = { id: string; title: string };

const copy = {
  title: "SF6 Consultor",
  newChat: "+ Nueva conversación",
  empty: "Aún no hay conversaciones.",
  remove: "Borrar conversación",
};

export function ChatApp() {
  // Generated after mount: a random value during prerender would be frozen into the page.
  const [chatId, setChatId] = useState<string | null>(null);
  const [initial, setInitial] = useState<UIMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState<Summary[]>([]);

  const refresh = useCallback(async () => {
    const response = await fetch("/api/conversations");
    if (response.ok) setList(await response.json());
  }, []);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect -- one-time setup on mount */
    setChatId(crypto.randomUUID());
    void refresh();
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [refresh]);

  const open = async (id: string) => {
    setLoading(true);
    const response = await fetch(`/api/conversations/${id}`);
    setInitial(response.ok ? await response.json() : []);
    setChatId(id);
    setLoading(false);
  };

  const startNew = () => {
    setInitial([]);
    setChatId(crypto.randomUUID());
  };

  const remove = async (id: string) => {
    await fetch(`/api/conversations/${id}`, { method: "DELETE" });
    if (id === chatId) startNew();
    await refresh();
  };

  return (
    <div className={styles.app}>
      <aside className={styles.sidebar}>
        <div className={styles.brand}>
          <span className={styles.logo}>SF6</span>
          <h1>{copy.title}</h1>
        </div>
        <button className={styles.new} onClick={startNew}>
          {copy.newChat}
        </button>
        <nav className={styles.list}>
          {list.length === 0 && <p className={styles.empty}>{copy.empty}</p>}
          {list.map((item) => (
            <div key={item.id} className={item.id === chatId ? styles.active : styles.item}>
              <button className={styles.title} onClick={() => open(item.id)}>
                {item.title}
              </button>
              <button className={styles.remove} aria-label={copy.remove} onClick={() => remove(item.id)}>
                ×
              </button>
            </div>
          ))}
        </nav>
      </aside>
      <div className={styles.main}>
        {chatId && !loading && <Chat key={chatId} id={chatId} initialMessages={initial} onSaved={refresh} />}
      </div>
    </div>
  );
}
