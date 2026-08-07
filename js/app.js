// ===============================
// NOVA AI APP
// ===============================

window.addEventListener("load", () => {
    console.log("🚀 Nova AI Started");

    // Hide typing
    const typing = document.getElementById("typingBox");
    if (typing) typing.style.display = "none";

    // Show sidebar
    const sidebar = document.querySelector(".sidebar");
    if (sidebar) sidebar.style.display = "flex";

    // Focus input
    const input = document.getElementById("messageInput");
    if (input) input.focus();

    console.log("✅ App Ready");
});