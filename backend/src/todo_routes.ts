
import { Router } from "express";
import mongoose from "mongoose";
import { TodoModel } from "./models/todo_model.js";

const todoRouter = Router();

todoRouter.post("/", async function (request, response) {
  try {
    const { title } = request.body;

    if (typeof title !== "string" || !title.trim()) {
      response.status(400).json({
        message: "Title is required"
      });
      return;
    }

    const todo = await TodoModel.create({
      title: title.trim()
    });

    response.status(201).json(todo);
  } catch (error: unknown) {
    console.error("Failed to create todo:", error);
    response.status(500).json({
      message: "Failed to create todo"
    });
  }
});

todoRouter.get("/", async function (_request, response) {
  try {
    const todoArray = await TodoModel.find().sort({ createdAt: -1 });
    response.json(todoArray);
  } catch (error: unknown) {
    console.error("Failed to fetch todo list:", error);
    response.status(500).json({
      message: "Failed to fetch todo list"
    });
  }
});

todoRouter.get("/:id", async function (request, response) {
  try {
    const { id } = request.params;

    if (!mongoose.isValidObjectId(id)) {
      response.status(400).json({
        message: "Invalid todo ID"
      });
      return;
    }

    const todo = await TodoModel.findById(id);

    if (!todo) {
      response.status(404).json({
        message: "Todo not found"
      });
      return;
    }

    response.json(todo);
  } catch (error: unknown) {
    console.error("Failed to fetch todo:", error);
    response.status(500).json({
      message: "Failed to fetch todo"
    });
  }
});

todoRouter.patch("/:id", async function (request, response) {
  try {
    const { id } = request.params;
    const { title, completed } = request.body;

    if (!mongoose.isValidObjectId(id)) {
      response.status(400).json({
        message: "Invalid todo ID"
      });
      return;
    }

    if (title === undefined && completed === undefined) {
      response.status(400).json({
        message: "Provide title or completed to update"
      });
      return;
    }

    if (title !== undefined && (typeof title !== "string" || !title.trim())) {
      response.status(400).json({
        message: "Title must be a non-empty string"
      });
      return;
    }

    if (completed !== undefined && typeof completed !== "boolean") {
      response.status(400).json({
        message: "Completed must be a boolean"
      });
      return;
    }

    const updateData: { title?: string; completed?: boolean } = {};

    if (title !== undefined) {
      updateData.title = title.trim();
    }

    if (completed !== undefined) {
      updateData.completed = completed;
    }

    const todo = await TodoModel.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true
    });

    if (!todo) {
      response.status(404).json({
        message: "Todo not found"
      });
      return;
    }

    response.json(todo);
  } catch (error: unknown) {
    console.error("Failed to update todo:", error);
    response.status(500).json({
      message: "Failed to update todo"
    });
  }
});
todoRouter.delete("/:id", async function (request, response) {
  try {
    const { id } = request.params;

    if (!mongoose.isValidObjectId(id)) {
      response.status(400).json({
        message: "Invalid todo ID"
      });
      return;
    }

    const todo = await TodoModel.findByIdAndDelete(id);

    if (!todo) {
      response.status(404).json({
        message: "Todo not found"
      });
      return;
    }

    response.status(204).send();
  } catch (error: unknown) {
    console.error("Failed to delete todo:", error);
    response.status(500).json({
      message: "Failed to delete todo"
    });
  }
});

export default todoRouter;
