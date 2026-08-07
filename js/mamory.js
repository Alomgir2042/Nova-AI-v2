let memory = [];

function remember(user, bot) {

    memory.push({
        user,
        bot
    });

    if (memory.length > 20) {
        memory.shift();
    }

}

function getMemory() {

    return memory
        .map(m => `User: ${m.user}\nNova: ${m.bot}`)
        .join("\n\n");

}

window.remember = remember;
window.getMemory = getMemory;