"use client";

import React from "react";
import Chat, { Bubble, useMessages } from "@chatui/core";
import "@chatui/core/dist/index.css";


export default function ChatPage() {
  const { messages, appendMsg } = useMessages([]);

  function handleSend(type, val) {
    if (type === "text" && val.trim()) {
      appendMsg({
        type: "text",
        content: { text: val },
        position: "right",
      });

      setTimeout(() => {
        appendMsg({
          type: "text",
          content: { text: "Hi there" },
        });
      }, 1000);
    }
  }

  function renderMessageContent(msg) {
    const { type, content } = msg;
    switch (type) {
      case "text":
        return <Bubble content={content.text} />;
      default:
        return null;
    }
  }

  return (
    <div className="h-screen w-screen ">
      <div className="max-w-3xl w-full h-full max-h-140  bg-white rounded-lg shadow-md mt-5">
        <Chat
          locale="en-US"
           emojis
          navbar={{ title: "Chat" }}
          placeholder="Type your message here..."
          messages={messages}
          renderMessageContent={renderMessageContent}
          onSend={handleSend}
          animated={true}
          className="h-full"
        />
      </div>
    </div>
  );
}
