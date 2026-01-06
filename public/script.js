async function sendMessage() {
  const input = document.getElementById("userInput");
  const chat = document.getElementById("chat");
  const message = input.value.trim();
  if (!message) return;

  chat.innerHTML += `<div class="message user"><b>Tu:</b> ${message}</div>`;
  input.value = "";
  chat.scrollTop = chat.scrollHeight;

  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message })
  });

  const data = await response.json();

  chat.innerHTML += `<div class="message ai"><b>Idea2Play AI:</b> ${data.reply}</div>`;
  chat.scrollTop = chat.scrollHeight;
}

