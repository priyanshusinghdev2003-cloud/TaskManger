import app from "./server.js";
import { PORT } from "./utils/constant.js";
import connectDB from "./Db/db.js";

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect to the database", err);
    process.exit(1);
  });
