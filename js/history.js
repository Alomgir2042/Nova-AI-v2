// ===============================
// History Module
// ===============================

const HISTORY_KEY = "nova_history";

function saveHistory(user, bot){

    let history = JSON.parse(
        localStorage.getItem(HISTORY_KEY) || "[]"
    );

    history.push({

        user:user,
        bot:bot,
        time:new Date().toLocaleTimeString()

    });

    localStorage.setItem(

        HISTORY_KEY,

        JSON.stringify(history)

    );

}

function loadHistory(){

    const history = JSON.parse(

        localStorage.getItem(HISTORY_KEY) || "[]"

    );

    if(!window.addMessage) return;

    history.forEach(item=>{

        addMessage(item.user,"user");

        addMessage(item.bot,"bot");

    });

}

function clearHistory(){

    localStorage.removeItem(HISTORY_KEY);

}

window.saveHistory = saveHistory;
window.loadHistory = loadHistory;
window.clearHistory = clearHistory;

console.log("✅ History Ready");