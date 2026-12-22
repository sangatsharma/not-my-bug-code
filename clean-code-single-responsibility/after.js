function sendMessage(chat, from, text) {
  const msg = text.trim();
  addToChat(chat, from, msg);
  notify(chat, from, msg);
}

function addToChat(chat, from, msg) {
  chat.messages.push(from + ": " + msg);
}

function notify(chat, from, msg) {
  chat.notice = from + ": " + msg;
}
