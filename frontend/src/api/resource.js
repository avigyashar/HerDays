import { api } from "./client.js";

// The four calls every admin-managed list shares.
export const resource = (path) => ({
  list: () => api(path),
  create: (data) => api(path, data),
  update: (id, data) => api(`${path}/${id}`, data, "PUT"),
  remove: (id) => api(`${path}/${id}`, null, "DELETE"),
});
