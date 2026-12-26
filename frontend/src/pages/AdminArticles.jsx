import ContentManager from "../components/admin/ContentManager.jsx";
import { resource } from "../api/resource.js";

const client = resource("/articles");
const fields = [
  { name: "title", label: "Title", required: true, maxLength: 150 },
  { name: "body", label: "Article text", rows: 10, required: true, maxLength: 10000 },
  { name: "source_url", label: "Source link (optional)", type: "url", maxLength: 500 },
  { name: "image", label: "Image (optional)", type: "file" },
];

export default function AdminArticles() {
  return <ContentManager title="Manage health articles" noun="Article" client={client} fields={fields} label={(a) => <strong>{a.title}</strong>} />;
}
