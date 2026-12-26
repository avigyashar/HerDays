import { useState } from "react";
import { uploadUrl } from "../../utils/urls.js";

const sizes = { sm: "h-8 w-8 text-sm", lg: "h-28 w-28 text-4xl" };

export default function Avatar({ user, size = "sm" }) {
  const [failedPath, setFailedPath] = useState(null);
  if (user.avatar_path && failedPath !== user.avatar_path)
    return <img src={uploadUrl(user.avatar_path)} alt={`${user.name} profile picture`} onError={() => setFailedPath(user.avatar_path)} className={`shrink-0 rounded-full object-cover ${sizes[size]}`} />;
  const initials = user.name.split(" ").map((word) => word[0]).slice(0, 2).join("").toUpperCase();
  return <span role="img" aria-label={`${user.name} default picture`} className={`inline-flex shrink-0 items-center justify-center rounded-full bg-surface font-bold text-primary ${sizes[size]}`}>{initials}</span>;
}
