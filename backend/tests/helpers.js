export const PNG = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");

export function registerForm(email, file = PNG, type = "image/png") {
  const form = new FormData();
  Object.entries({ name: "Test", email, password: "password1", acceptedTerms: "true" }).forEach(([k, v]) => form.set(k, v));
  if (file) form.set("avatar", new Blob([file], { type }), "me.png");
  return form;
}
