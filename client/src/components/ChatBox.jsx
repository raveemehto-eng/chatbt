import React, { useState, useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";

const ChatBox = () => {
  const [chatLog, setChatLog] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatLog]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessages = [
      ...chatLog,
      { role: "user", content: input },
    ];

    setChatLog(newMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("https://chatbt-8rh0.onrender.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: newMessages,
        }),
      });

      const data = await response.json();

      setChatLog([
        ...newMessages,
        { role: "assistant", content: data.message },
      ]);

    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="chat-log">
        {chatLog.map((msg, i) => (
          <ChatMessage key={i} {...msg} />
        ))}

        {loading && <div className="chat-message assistant">Typing...</div>}

        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-holder">
        <form onSubmit={handleSubmit}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="chat-input-textarea"
            placeholder="Ask anything..."
          />
        </form>
      </div>
    </>
  );
};

export default ChatBox;
