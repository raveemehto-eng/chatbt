import React from "react";

import bot from "../assets/bot.svg";
import human from "../assets/user.svg";

const ChatMessage = ({ role, content }) => {
  const isBot = role === "assistant";

  return (
    <div
      className="chat-message"
      style={{ background: isBot ? "#49455a" : "#202123cc" }}
    >
      <div
        className="avatar"
        style={{ background: isBot ? "#0da37f" : "#71059b" }}
      >
        <img src={isBot ? bot : human} alt="" />
      </div>

      <div className="message">{content}</div>
    </div>
  );
};

export default ChatMessage;