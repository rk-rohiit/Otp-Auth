import { app } from "./app.js";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Use PORT from .env, fallback to 5000
const port = process.env.PORT || 5000;

// Start the server
app.listen(port, () => {
  console.log(`Server running at: http://localhost:${port}`);
});
