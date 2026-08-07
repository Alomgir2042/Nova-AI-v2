// ===============================
// Settings Module
// ===============================

const settingsBtn = document.getElementById("settingsBtn");

let darkMode = true;

function toggleDarkMode(){

    darkMode = !darkMode;

    if(darkMode){

        document.body.classList.remove("light");

        localStorage.setItem("nova_theme","dark");

    }else{

        document.body.classList.add("light");

        localStorage.setItem("nova_theme","light");

    }

}

function loadTheme(){

    const theme = localStorage.getItem("nova_theme");

    if(theme==="light"){

        darkMode = false;

        document.body.classList.add("light");

    }

}

if(settingsBtn){

    settingsBtn.onclick=function(){

        toggleDarkMode();

    };

}

window.addEventListener("load",loadTheme);

console.log("✅ Settings Ready");