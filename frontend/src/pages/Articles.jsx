import { useEffect, useState } from "react";
import { api } from "../api/client.js";
import Accordion from "../components/ui/Accordion.jsx";
import CloseButton from "../components/ui/CloseButton.jsx";
import EmptyState from "../components/ui/EmptyState.jsx";
import { uploadUrl } from "../utils/urls.js";

// The cross closes the dropdown it sits in.
const closePanel = (event) => {
  const panel = event.currentTarget.closest("details");
  panel.open = false;
  panel.querySelector("summary").focus();
};

export default function Articles() {
  const [articles, setArticles] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => { api("/articles").then(setArticles).catch((e) => setError(e.message)); }, []);

  const items = articles?.map((a) => ({
    id: `article-${a.id}`,
    title: a.title,
    summary: new Date(a.created_at).toLocaleDateString("en-GB", { dateStyle: "long" }),
    body: (
      <div className="break-words">
        <div className="flex justify-end"><CloseButton onClick={closePanel} label={`Close ${a.title}`} /></div>
        {a.image_path && <img className="w-full max-h-96 rounded-md object-cover" src={uploadUrl(a.image_path)} alt={`Illustration for the article “${a.title}”`} />}
        <p className="whitespace-pre-line">{a.body}</p>
        {a.source_url && <a href={a.source_url} target="_blank" rel="noreferrer">Read the source</a>}
      </div>
    ),
  }));

  return (
    <div className="max-w-[70ch]">
      <h1>Health articles</h1>
      <p className="text-muted">General information, not medical advice. See a doctor about any change that worries you.</p>
      {error && <p className="error" role="alert">{error}</p>}
      {!articles && !error && <p className="text-muted">Loading...</p>}
      {articles?.length === 0 && <EmptyState>No articles have been published yet.</EmptyState>}
      {items?.length > 0 && <Accordion items={items} />}
    </div>
  );
}
