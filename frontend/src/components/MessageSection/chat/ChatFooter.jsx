import React, { useState } from "react";
import EmojiPicker from "./EmojiPicker.jsx";
import { sendMessage } from "../../../services/messageApi";
// import { sendMessage } from "../../../services/chatApi.js";
import { socket } from "../../../services/socket";
import { useRef } from "react";

import { useAuth } from "../../../contexts/AuthContext";

const ChatFooter = ({ chatId, onNewMessage }) => {
  const { user } = useAuth();
  const CURRENT_USER_ID = user?._id;
  const [showEmoji, setShowEmoji] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [text, setText] = useState("");
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const typingTimeoutRef = useRef(null);

  const addEmoji = (emoji) => {
    setText((prev) => prev + emoji);
  };
  const handleSend = async () => {
    console.log("SEND PAYLOAD 👉", {
      chatId,
      sender: CURRENT_USER_ID,
      text,
    });
    if (!chatId || !CURRENT_USER_ID || !text.trim()) {
      console.error("❌ Missing chatId or text");
      return;
    }

    const msg = await sendMessage({
      chatId,
      text,
    });

    console.log("SEND MESSAGE 👉", {
      chatId,
      text,
      socketConnected: socket.connected,
    });

    // Normalize emitted payload so server receives `chatId` consistently
    const emitPayload = {
      ...msg,
      chatId: msg.chat?._id || msg.chat || msg.chatId,
    };

    console.log("[socket] emitting sendMessage:", emitPayload);
    // Ensure client is joined to the chat room before emitting
    try {
      socket.emit("joinChat", emitPayload.chatId);
    } catch (err) {
      console.warn("joinChat emit failed:", err);
    }

    socket.emit("sendMessage", emitPayload);
    // Dispatch a local event so UI (Sidebar) updates immediately (optimistic)
    try {
      window.dispatchEvent(
        new CustomEvent("localNewMessage", { detail: emitPayload }),
      );
    } catch (err) {
      console.warn("Could not dispatch localNewMessage event", err);
    }
    onNewMessage?.(msg);
    setText("");
  };

  const handleTyping = (e) => {
    setText(e.target.value);

    socket.emit("typing", {
      chatId,
      username: user?.username,
    });

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("stopTyping", chatId);
    }, 1000);
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (e) => {
        audioChunksRef.current.push(e.data);
      };

      mediaRecorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, {
          type: "audio/webm",
        });

        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);

        reader.onloadend = () => {
          socket.emit("sendMessage", {
            chatId,
            sender: CURRENT_USER_ID,
            type: "audio",
            audio: reader.result,
          });
        };
      };

      mediaRecorder.start();
      setIsRecording(true);
    } catch (err) {
      console.error("Mic permission denied", err);
    }
  };

  const stopRecording = () => {
    mediaRecorderRef.current.stop();
    setIsRecording(false);
  };

  return (
    <footer className={`footer ${showEmoji ? "emoji-open" : ""}`}>
      <button onClick={() => setShowEmoji((prev) => !prev)}>
        <i className="fa-regular fa-face-smile"></i>
      </button>

      <button>
        <i className="fa-regular fa-image"></i>
      </button>

      <input
        placeholder="Message..."
        value={text}
        onChange={handleTyping}
        onKeyDown={(e) => e.key === "Enter" && handleSend()}
      />

      <button
        className={`mic-icon-wrapper ${isRecording ? "recording" : ""}`}
        onClick={isRecording ? stopRecording : startRecording}
      >
        <i className="fa-solid fa-microphone"></i>
        {isRecording && <span className="mic-dot"></span>}
      </button>

      <button className="send-btn" onClick={handleSend}>
        <i className="fa-solid fa-paper-plane"></i>
      </button>

      {showEmoji && <EmojiPicker onSelect={addEmoji} />}
    </footer>
  );
};

export default ChatFooter;
