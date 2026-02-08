const Message = require("./src/models/Message");
const Chat = require("./src/models/Chat");
let onlineUsers = new Map();
socket.on("sendMessage", async data => {
  const { chatId, senderId, text } = data;

  const message = await Message.create({
    chat: chatId,
    sender: senderId,
    text,
  });

  await Chat.findByIdAndUpdate(chatId, {
    lastMessage: message._id,
  });

  io.to(chatId).emit("receivemessage", message);
});


socket.on("messageSeen", async messageId => {
  await Message.findByIdAndUpdate(messageId, { status: "seen" });
  io.emit("messageSeen", messageId);
});

io.on("connection", socket => {
  socket.on("userOnline", userId => {
    onlineUsers.set(userId, socket.id);
    io.emit("onlineUsers", Array.from(onlineUsers.keys()));
  });
  socket.on("disconnect", () => {
    for (let [userId, socketId] of onlineUsers) {
      if (socketId === socket.id) {
        onlineUsers.delete(userId);
        break;
      }
    }
    io.emit("onlineUsers", Array.from(onlineUsers.keys()));
  });
});