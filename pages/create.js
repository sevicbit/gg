import { useState } from "react";

export default function Create() {
  const [script, setScript] = useState("");
  const [loading, setLoading] = useState(false);
  const [url, setUrl] = useState("");

  async function createRaw() {
    setLoading(true);

    const res = await fetch("/api/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: script }),
    });

    const data = await res.json();
    setUrl(`${window.location.origin}/api/raw/${data.id}`);

    setLoading(false);
  }

  return (
    <div style={{ padding: "20px", fontFamily: "monospace" }}>
      <h1>Create RAW Script</h1>

      <textarea
        style={{
          width: "100%",
          height: "200px",
          background: "#111",
          color: "#0f0",
          padding: "10px",
          fontSize: "14px",
        }}
        placeholder="Paste your script here..."
        value={script}
        onChange={(e) => setScript(e.target.value)}
      />

      <button
        onClick={createRaw}
        disabled={loading}
        style={{
          marginTop: "10px",
          padding: "10px 20px",
          background: "#0f0",
          border: "none",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        {loading ? "Creating..." : "Create RAW Link"}
      </button>

      {url && (
        <div style={{ marginTop: "20px" }}>
          <p>Your RAW Link:</p>
          <code style={{ background: "#222", padding: "5px" }}>{url}</code>
        </div>
      )}
    </div>
  );
}
