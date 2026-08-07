function random(min,max){

    return Math.floor(Math.random()*(max-min+1))+min;

}

function uuid(){

    return Date.now()+"-"+random(1000,9999);

}

function formatDate(){

    return new Date().toLocaleString();

}