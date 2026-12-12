export function notFound(req, res) {
  res.status(404).json({ message: "Route not found" });
}

export function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let message = err.message;
  if (err.code === "23505") [status, message] = [409, "That email is already registered"];
  else if (["22P02", "22007", "22008"].includes(err.code)) [status, message] = [400, "Invalid input"];
  else if (status >= 500) {
    console.error(err);
    message = "Something went wrong on the server";
  }
  res.status(status).json({ message });
}
