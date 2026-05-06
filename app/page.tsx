"use client";

import { useState } from "react";
import { useCopilotReadable, useCopilotAction } from "@copilotkit/react-core";
import { CopilotSidebar } from "@copilotkit/react-ui";

type Todo = { id: string; text: string; done: boolean };

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");

  // Expose the todo list to the agent on every render
  useCopilotReadable({
    description: "The user's current todo list",
    value: todos,
  });

  // Let the agent add todos
  useCopilotAction({
    name: "addTodo",
    description: "Add a new todo item to the list.",
    parameters: [
      {
        name: "text",
        type: "string",
        description: "The todo text",
        required: true,
      },
    ],
    handler: ({ text }) => {
      setTodos((prev) => [
        ...prev,
        { id: crypto.randomUUID(), text, done: false },
      ]);
    },
  });

  // Let the agent toggle a todo's done state
  useCopilotAction({
    name: "toggleTodo",
    description: "Toggle the done state of a todo item by its id.",
    parameters: [
      {
        name: "id",
        type: "string",
        description: "The id of the todo to toggle",
        required: true,
      },
    ],
    handler: ({ id }) => {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
      );
    },
  });

  // Let the agent remove a todo
  useCopilotAction({
    name: "removeTodo",
    description: "Remove a todo item by its id.",
    parameters: [
      {
        name: "id",
        type: "string",
        description: "The id of the todo to remove",
        required: true,
      },
    ],
    handler: ({ id }) => {
      setTodos((prev) => prev.filter((t) => t.id !== id));
    },
  });

  function addManually() {
    const text = input.trim();
    if (!text) return;
    setTodos((prev) => [
      ...prev,
      { id: crypto.randomUUID(), text, done: false },
    ]);
    setInput("");
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="max-w-xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">
          📝 Todo Copilot
        </h1>

        {/* Manual add */}
        <div className="flex gap-2 mb-6">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addManually()}
            placeholder="Add a task…"
            className="flex-1 px-4 py-2.5 rounded-lg border border-slate-200 text-sm outline-none focus:ring-2 focus:ring-slate-900"
          />
          <button
            onClick={addManually}
            className="px-5 py-2.5 rounded-lg bg-slate-900 text-white text-sm font-medium hover:bg-slate-700 transition-colors"
          >
            Add
          </button>
        </div>

        {/* Todo list */}
        {todos.length === 0 ? (
          <p className="text-slate-400 text-center mt-16">
            No tasks yet. Add one above or ask the copilot →
          </p>
        ) : (
          <ul className="space-y-2">
            {todos.map((todo) => (
              <li
                key={todo.id}
                className="flex items-center gap-3 px-4 py-3 bg-white rounded-lg border border-slate-200"
              >
                <input
                  type="checkbox"
                  checked={todo.done}
                  onChange={() =>
                    setTodos((prev) =>
                      prev.map((t) =>
                        t.id === todo.id ? { ...t, done: !t.done } : t
                      )
                    )
                  }
                  className="w-4 h-4 cursor-pointer accent-slate-900"
                />
                <span
                  className={`flex-1 text-sm ${
                    todo.done
                      ? "line-through text-slate-400"
                      : "text-slate-800"
                  }`}
                >
                  {todo.text}
                </span>
                <button
                  onClick={() =>
                    setTodos((prev) => prev.filter((t) => t.id !== todo.id))
                  }
                  className="text-slate-300 hover:text-slate-500 text-lg leading-none transition-colors"
                  title="Remove"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
      </main>

      {/* CopilotKit chat sidebar */}
      <CopilotSidebar
        instructions="You help the user manage their todo list. You can add tasks (addTodo), toggle them done/undone (toggleTodo using the item's id from the readable), and remove them (removeTodo). When the user asks what's on the list, read the current todos from context."
        labels={{
          title: "Todo Copilot",
          initial:
            "Hi! I can help manage your tasks. Try:\n• 'Add: buy milk'\n• 'Mark the first task done'\n• 'What's on my list?'\n• 'Remove all done tasks'",
        }}
        defaultOpen={true}
      />
    </div>
  );
}
