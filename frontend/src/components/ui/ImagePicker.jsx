import { useEffect, useState } from "react";

const TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 2 * 1024 * 1024;

// A file input with a preview. The server checks the file again.
export default function ImagePicker({ name, label, onChoose, required, round }) {
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);

  function choose(event) {
    const input = event.target;
    let file = input.files[0];
    const problem = !file ? "" : !TYPES.includes(file.type) ? "Choose a JPG, PNG or WebP image"
      : file.size > MAX_SIZE ? "The image must be 2 MB or smaller" : "";
    if (problem) { input.value = ""; file = undefined; }
    setError(problem);
    setPreview(file ? URL.createObjectURL(file) : "");
    onChoose?.(file ?? null);
  }

  return (
    <label>{label}
      <input type="file" name={name} accept={TYPES.join(",")} onChange={choose} required={required} />
      <span className="small muted">JPG, PNG or WebP, up to 2 MB.</span>
      {preview && <img src={preview} alt="Preview of the chosen picture" className={`h-28 w-28 object-cover ${round ? "rounded-full" : "rounded-md"}`} />}
      {error && <span className="error" role="alert">{error}</span>}
    </label>
  );
}
