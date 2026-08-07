// ===============================
// UI Module
// ===============================

window.showTyping = function () {
    typingBox.style.display = "flex";
};

window.hideTyping = function () {
    typingBox.style.display = "none";
};

window.scrollToBottom = function () {

    chatContainer.scrollTop = chatContainer.scrollHeight;

};

window.toggleTheme = function () {

    document.body.classList.toggle("light");

};

console.log("✅ UI Ready");