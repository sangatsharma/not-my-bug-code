// The change request: "show who sent each message in the chat".
// The quick fix put the name into msg, which the notification also uses.
function sendMessage(chat, from, text) {
  const msg = from + ": " + text.trim();
  chat.messages.push(msg);
  chat.notice = from + ": " + msg;
}
