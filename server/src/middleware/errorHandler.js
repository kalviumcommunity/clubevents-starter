// Provided. Services throw an Error with a status; this turns it into JSON.
export default function errorHandler(err, req, res, next) {
  const status = err.status || 500;
  res.status(status).json({ error: err.message || "Server error" });
}
