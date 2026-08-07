// ===============================
// Voice Module
// ===============================

const voiceBtn = document.getElementById("voiceBtn");

window.voiceMode = false;

let recognition = null;

if ("webkitSpeechRecognition" in window) {

    recognition = new webkitSpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    voiceBtn.onclick = function () {

        window.voiceMode = true;

        recognition.start();

        voiceBtn.innerHTML = "🎙️";

    };

    recognition.onresult = function (e) {

        const text = e.results[0][0].transcript;

        input.value = text;

        sendMessage();

    };

    recognition.onend = function () {

        window.voiceMode = false;

        voiceBtn.innerHTML = "🎤";

    };

    recognition.onerror = function () {

        window.voiceMode = false;

        voiceBtn.innerHTML = "🎤";

    };

}

function speak(text){

    speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = "en-US";
    speech.rate = 0.95;
    speech.pitch = 1;
    speech.volume = 1;

    speechSynthesis.speak(speech);

}

window.speak = speak;

console.log("✅ Voice Ready");