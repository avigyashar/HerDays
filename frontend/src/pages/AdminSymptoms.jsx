import ContentManager from "../components/admin/ContentManager.jsx";
import { resource } from "../api/resource.js";
import { api } from "../api/client.js";

const client = resource("/admin/symptoms");
const fields = [
  { name: "name_en", label: "English name", required: true, maxLength: 60 },
  { name: "name_ne", label: "Nepali name", lang: "ne", required: true, maxLength: 60 },
  { name: "category", label: "Type", options: [["symptom", "Symptom"], ["mood", "Mood"]] },
];

export default function AdminSymptoms() {
  return (
    <ContentManager title="Manage symptoms" noun="Symptom" client={client} fields={fields}
      label={(s) => <><strong>{s.name_en}</strong> ({s.name_ne}), {s.category}{!s.active && ", hidden"}</>}
      extra={(s, run) => (
        <button type="button" className="ghost" onClick={() => run(async () => {
          await api(`/admin/symptoms/${s.id}`, { active: !s.active }, "PATCH");
          return s.active ? "Symptom hidden" : "Symptom shown";
        })}>{s.active ? "Hide" : "Show"}</button>
      )} />
  );
}
