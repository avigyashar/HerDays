import ContentManager from "../components/admin/ContentManager.jsx";
import { resource } from "../api/resource.js";
import { formatAd } from "../utils/dates.js";

const client = resource("/observances");
const fields = [
  { name: "title", label: "Title", required: true, maxLength: 120 },
  { name: "ad_date", label: "AD date (leave empty if not announced)", type: "date" },
  { name: "description", label: "Description", rows: 4, maxLength: 1000 },
  { name: "image", label: "Image (optional)", type: "file" },
];

export default function AdminObservances() {
  return (
    <ContentManager title="Manage observances" noun="Observance" client={client} fields={fields}
      label={(o) => <><strong>{o.title}</strong>, {o.ad_date ? formatAd(o.ad_date) : "date not announced"}</>} />
  );
}
