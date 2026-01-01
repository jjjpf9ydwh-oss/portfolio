function sendMessage() {
    let input = document.getElementById("user-input");
    let message = input.value.trim();

    if (message === "") return;

    addMessage("You", message, "user");

    // Fake AI response (replace with real AI API later)
    setTimeout(() => {
        addMessage("AI", "I am your AI assistant 🤖", "ai");
    }, 500);

    input.value = "";
}

function addMessage(sender, text, className) {
    let chatBox = document.getElementById("chat-box");
    let msg = document.createElement("div");
    msg.className = "message " + className;
    msg.innerHTML = `<strong>${sender}:</strong> ${text}`;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}
