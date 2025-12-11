const mySubmit = document.getElementById("mySubmit");
const myText = document.getElementById("myText");

const myH1 = document.getElementById("myH1");

const myP = document.getElementById("myP");

let username;

mySubmit.onclick = function(){
    username = myText.value;

    myH1.textContent = `Welcome ${username}`;


    myP.textContent = `How can we help you  ${username}??`;


};