"use client";

import { useState } from "react";

type Message = {
  role: string;
  content: string;
};

export default function AIChats() {

  const [input, setInput] = useState("");

  const [messages, setMessages] =
    useState<Message[]>([
      {
        role: "assistant",
        content:
          "Hello 👋 I am your AI Spend Optimization Assistant.",
      },
    ]);

  const [loading, setLoading] =
    useState(false);

  const handleSend = () => {

    if (!input.trim()) return;

    const currentInput =
      input.toLowerCase();

    const userMessage = {
      role: "user",
      content: input,
    };

    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);

    setInput("");

    setLoading(true);

    let aiReply =
      "Your AI infrastructure appears healthy overall.";

    if (
      currentInput.includes("save")
    ) {
      aiReply =
        "You could reduce AI costs by removing unused subscriptions and consolidating overlapping tools.";
    }

    else if (
      currentInput.includes("optimize")
    ) {
      aiReply =
        "Optimizing organization-wide AI usage policies may improve efficiency and reduce operational spending.";
    }

    else if (
      currentInput.includes("team")
    ) {
      aiReply =
        "Enterprise AI plans often provide better long-term pricing for larger teams.";
    }

    else if (
      currentInput.includes("chatgpt")
    ) {
      aiReply =
        "Review whether every employee requires premium AI subscriptions or if shared access could improve efficiency.";
    }

    else if (
      currentInput.includes("budget")
    ) {
      aiReply =
        "Monthly AI spending limits can help maintain predictable operational expenses.";
    }

    else if (
      currentInput.includes("tools")
    ) {
      aiReply =
        "Your organization may benefit from reducing overlapping AI tools with similar capabilities.";
    }

    else if (
      currentInput.includes("subscription")
    ) {
      aiReply =
        "Auditing inactive subscriptions quarterly may significantly reduce unnecessary AI spending.";
    }

    const aiMessage = {
      role: "assistant",
      content: aiReply,
    };

    setTimeout(() => {

      setMessages((prev) => [
        ...prev,
        aiMessage,
      ]);

      setLoading(false);

    }, 800);
  };

  return (

    <div className="bg-zinc-900 p-6 rounded-2xl border border-zinc-700 mt-6">

      <h2 className="text-2xl font-bold mb-4">
        AI Assistant
      </h2>

      <div className="space-y-3 mb-4 max-h-[300px] overflow-y-auto">

        {messages.map(
          (message, index) => (

            <div
              key={index}
              className={`p-3 rounded-xl ${
                message.role === "user"
                  ? "bg-blue-600 text-white ml-auto w-fit max-w-[80%]"
                  : "bg-zinc-800 text-zinc-100 mr-auto w-fit max-w-[80%]"
              }`}
            >
              {message.content}
            </div>

          )
        )}

        {loading && (

          <div className="bg-zinc-800 text-zinc-100 mr-auto w-fit max-w-[80%] p-3 rounded-xl">
            Thinking...
          </div>

        )}

      </div>

      <div className="flex gap-2">

        <input
          value={input}
          onChange={(e) =>
            setInput(e.target.value)
          }
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
          placeholder="Ask about AI spending..."
          className="flex-1 p-3 rounded-xl bg-zinc-800 border border-zinc-700 outline-none"
        />

        <button
          onClick={handleSend}
          className="bg-blue-600 hover:bg-blue-700 px-5 rounded-xl font-semibold"
        >
          Send
        </button>

      </div>

    </div>
  );
}