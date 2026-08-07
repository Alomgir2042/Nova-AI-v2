// ===============================
// Upload Module
// ===============================

console.log("✅ Upload Module Loaded");

const attachBtn = document.getElementById("attachBtn");
const fileInput = document.getElementById("fileInput");

if (attachBtn && fileInput) {

    attachBtn.onclick = function () {

        fileInput.click();

    };

    fileInput.onchange = function () {

        const file = this.files[0];

        if (!file) return;

        addMessage("📎 " + file.name, "user");

        if (file.type.startsWith("image/")) {

            const reader = new FileReader();

            reader.onload = function (e) {

                const msg = document.createElement("div");

                msg.className = "message user";

                msg.innerHTML = `

<div class="avatar">👤</div>

<div class="bubble">

<img src="${e.target.result}" style="max-width:300px;border-radius:12px;">

</div>

                `;

                chatContainer.appendChild(msg);

                chatContainer.scrollTop = chatContainer.scrollHeight;

            };

            reader.readAsDataURL(file);

        }

    };

}

console.log("✅ Upload Ready");