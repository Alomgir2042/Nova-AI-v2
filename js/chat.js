const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const typingBox = document.getElementById("typingBox");
const chat = document.getElementById("chatContainer");

window.input = input;
window.chatContainer = chat;

const messages = [];

function addMessage(text, sender){

    const msg = document.createElement("div");

    msg.className = "message " + sender;

    msg.innerHTML = `

        <div class="avatar">

            ${sender==="user" ? "👤" : "🤖"}

        </div>

        <div class="bubble">

            <h4>${sender==="user" ? "You" : "Nova AI"}</h4>

            <p>${text}</p>

            <small>${new Date().toLocaleTimeString()}</small>

        </div>

    `;

    chat.appendChild(msg);

    chat.scrollTop = chat.scrollHeight;

    messages.push({

        sender:sender,

        text:text

    });

}
// ===============================
// AI Reply
// ===============================

async function askAI(message){

    try{

        const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {

                method:"POST",

                headers:{

                    "Authorization":"Bearer " + OPENROUTER_API_KEY,

                    "Content-Type":"application/json"

                },

                body:JSON.stringify({

                    model:"deepseek/deepseek-chat-v3-0324",

                    messages:[

                        {

                            role:"system",

                            content:"You are Nova AI Assistant."

                        },

                        {

                            role:"user",

                            content:message

                        }

                    ]

                })

            }

        );

        const data = await response.json();

        if(data.error){

            return "❌ " + data.error.message;

        }

        return data.choices[0].message.content;

    }catch(e){

        console.log(e);

        return "❌ Unable to connect.";

    }

}

// ===============================
// Reply
// ===============================

async function getReply(text){

    if(window.replies && replies[text]){

        return replies[text];

    }

    return await askAI(text);

}

// ===============================
// Send Message
// ===============================

async function sendMessage(){

    const text = input.value.trim();

    if(text==="") return;

    addMessage(text,"user");

    input.value="";

    typingBox.style.display="flex";

    const reply = await getReply(text);

    typingBox.style.display="none";

    addMessage(reply,"bot");

    if(window.saveHistory){

        saveHistory(text,reply);

    }

    if(window.voiceMode && window.speak){

        speak(reply);

    }

}

window.sendMessage=sendMessage;
window.addMessage=addMessage;
// ===============================
// Events
// ===============================

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown",function(e){

    if(e.key==="Enter"){

        sendMessage();

    }

});

// ===============================
// Load History
// ===============================

window.addEventListener("load",function(){

    if(window.loadHistory){

        loadHistory();

    }

    input.focus();

});

// ===============================
// Scroll Button
// ===============================

const scrollBottom=document.getElementById("scrollBottom");

chat.addEventListener("scroll",function(){

    if(chat.scrollTop<chat.scrollHeight-700){

        scrollBottom.style.display="block";

    }else{

        scrollBottom.style.display="none";

    }

});

scrollBottom.addEventListener("click",function(){

    chat.scrollTo({

        top:chat.scrollHeight,

        behavior:"smooth"

    });

});

console.log("✅ Chat Ready");