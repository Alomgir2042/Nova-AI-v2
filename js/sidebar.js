// ===============================
// Sidebar Module
// ===============================

const chatList = document.getElementById("chatList");

function updateChatList() {

    if (!chatList) return;

    chatList.innerHTML = "";

}

window.addEventListener("load", updateChatList);

console.log("✅ Sidebar Ready");