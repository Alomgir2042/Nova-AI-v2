// ===============================
// Storage Module
// ===============================

const STORAGE_KEY = "nova_history";

function remember(user, bot){

    let data = JSON.parse(

        localStorage.getItem(STORAGE_KEY) || "[]"

    );

    data.push({

        user:user,

        bot:bot,

        time:Date.now()

    });

    localStorage.setItem(

        STORAGE_KEY,

        JSON.stringify(data)

    );

}

function getMemory(){

    let data = JSON.parse(

        localStorage.getItem(STORAGE_KEY) || "[]"

    );

    return data.map(item =>

        "User: " + item.user +

        "\nNova: " + item.bot

    ).join("\n");

}

function clearMemory(){

    localStorage.removeItem(STORAGE_KEY);

}

window.remember = remember;
window.getMemory = getMemory;
window.clearMemory = clearMemory;

console.log("✅ Storage Ready");