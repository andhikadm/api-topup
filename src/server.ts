import app from "./app";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`
  🚀 Server meluncur di http://localhost:${PORT}
  🎮 API Game Ready!
  `);
});