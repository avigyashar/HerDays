import { useCallback, useEffect, useState } from "react";
import Dialog from "../ui/Dialog.jsx";
import CloseButton from "../ui/CloseButton.jsx";
import EmptyState from "../ui/EmptyState.jsx";
import ImagePicker from "../ui/ImagePicker.jsx";
import Toast from "../ui/Toast.jsx";

const blank = (fields) => Object.fromEntries(fields.map((f) => [f.name, f.options?.[0][0] ?? ""]));

// List, add, edit and delete for one kind of admin content.
export default function ContentManager({ title, noun, client, fields, label, extra }) {
  const [items, setItems] = useState(null);
  const [form, setForm] = useState(() => blank(fields));
  const [editingId, setEditingId] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [error, setError] = useState("");
  const [toast, setToast] = useState("");
  const clearToast = useCallback(() => setToast(""), []);

  const load = () => client.list().then(setItems).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const [formKey, setFormKey] = useState(0);
  const reset = () => { setForm(blank(fields)); setEditingId(null); setFormKey((k) => k + 1); };
  // Lists with an image field are sent as form data.
  const payload = () => {
    if (!fields.some((f) => f.type === "file")) return form;
    const data = new FormData();
    fields.forEach((f) => form[f.name] !== "" && form[f.name] != null && data.append(f.name, form[f.name]));
    return data;
  };
  async function run(action) {
    setError("");
    try {
      setToast(await action());
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  const save = (event) => {
    event.preventDefault();
    run(async () => {
      if (editingId) await client.update(editingId, payload());
      else await client.create(payload());
      reset();
      return editingId ? "Changes saved" : `${noun} added`;
    });
  };
  const edit = (item) => {
    setEditingId(item.id);
    setForm(Object.fromEntries(fields.map((f) => [f.name, f.type === "file" ? "" : item[f.name] ?? ""])));
    setFormKey((k) => k + 1);
    window.scrollTo({ top: 0 });
  };
  const confirmDelete = () => {
    const { id } = deleting;
    setDeleting(null);
    run(async () => {
      const { message } = await client.remove(id);
      if (id === editingId) reset();
      return message;
    });
  };

  return (
    <>
      <h1>{title}</h1>
      {error && <p className="error mb-4" role="alert">{error}</p>}
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_24rem]">
        <section>
          {!items && !error && <p className="text-muted">Loading...</p>}
          {items?.length === 0 && <EmptyState>Nothing here yet. Use the form to add the first one.</EmptyState>}
          <ul className="m-0 list-none p-0">
            {items?.map((item) => (
              <li key={item.id} className="flex flex-col gap-2 border-t border-line py-3 sm:flex-row sm:justify-between">
                <span className="min-w-0 break-words">{label(item)}</span>
                <span className="flex shrink-0 gap-2 self-start">
                  <button type="button" className="ghost" onClick={() => edit(item)}>Edit</button>
                  {extra?.(item, run)}
                  <button type="button" className="ghost" onClick={() => setDeleting(item)}>Delete</button>
                </span>
              </li>
            ))}
          </ul>
        </section>
        <section className="order-first self-start rounded-md bg-surface p-6 lg:order-none">
          <div className="flex items-start justify-between gap-4">
            <h2>{editingId ? `Edit ${noun.toLowerCase()}` : `Add ${noun.toLowerCase()}`}</h2>
            {editingId && <CloseButton onClick={reset} label="Stop editing" />}
          </div>
          <form key={formKey} onSubmit={save}>
            {fields.map(({ name, label: text, options, rows, ...props }) => {
              if (props.type === "file")
                return <ImagePicker key={name} label={text} onChoose={(file) => setForm((old) => ({ ...old, [name]: file }))} />;
              const shared = { name, value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }), ...props };
              return (
                <label key={name}>{text}
                  {options ? <select {...shared}>{options.map(([v, t]) => <option key={v} value={v}>{t}</option>)}</select>
                    : rows ? <textarea rows={rows} {...shared} /> : <input {...shared} />}
                </label>
              );
            })}
            <div className="flex gap-2">
              <button type="submit">{editingId ? "Save changes" : "Add"}</button>
            </div>
          </form>
        </section>
      </div>
      {deleting && (
        <Dialog title={`Delete this ${noun.toLowerCase()}?`} onClose={() => setDeleting(null)}>
          <div className="break-words pb-4">{label(deleting)}</div>
          <div className="flex gap-2">
            <button type="button" onClick={confirmDelete}>Delete</button>
          </div>
        </Dialog>
      )}
      <Toast message={toast} onDone={clearToast} />
    </>
  );
}
