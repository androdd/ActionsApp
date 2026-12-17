import { useEffect, useState } from "react";

export function App() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    const controller = new AbortController();

    async function loadMessage() {
      try {
        const response = await fetch("/api/hello", { signal: controller.signal });
        if (!response.ok) throw new Error(`Request failed: ${response.status}`);
        setMessage(await response.text());
      } catch (error) {
        if (!controller.signal.aborted) setMessage(String(error));
      }
    }

    void loadMessage();
    return () => controller.abort();
  }, []);

  return <h1>{message}</h1>;
}
