import app from "./app.js";

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`ClubEvents API on http://localhost:${port}`));
