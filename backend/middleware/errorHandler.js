const duplicateMessages = {
  users_email_key: "That email is already registered",
  period_logs_user_start: "You already have a log for that start date",
};

export function notFound(req, res) {
  res.status(404).json({ message: "Route not found" });
}

export function errorHandler(err, req, res, next) {
  let status = err.status || 500;
  let message = err.message;
  if (err.code === "23505") [status, message] = [409, duplicateMessages[err.constraint] ?? "That entry already exists"];
  else if (["22P02", "22003", "22007", "22008"].includes(err.code)) [status, message] = [400, "Invalid input"];
  else if (status >= 500) {
    console.error(err);
    message = "Something went wrong on the server";
  }
  res.status(status).json({ message });
}
