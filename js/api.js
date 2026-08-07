// ===============================
// API Module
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

                            content:"You are Nova AI Assistant. Reply naturally."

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

    }

    catch(error){

        console.error(error);

        return "❌ Network Error.";

    }

}

window.askAI = askAI;

console.log("✅ API Ready");