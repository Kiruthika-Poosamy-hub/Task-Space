
import express from "express";
import { connectDatabase } from "./database.js";
import todoRouter from "./todo_routes.js";

const app = express();
const port = 5000;

app.use(express.json());

app.get("/", function (_request, response) {
  response.json({
    message: "TODO API is running"
  });
});

app.use("/todos", todoRouter);

async function startServer(): Promise<void> {
  await connectDatabase();

  app.listen(port, function () {
    console.log(`TODO API is running on port ${port}`);
  });
}

startServer().catch(function (error: unknown) {
  console.error("Failed to start the server:", error);
  process.exitCode = 1;
});
