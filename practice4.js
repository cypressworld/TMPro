//import the function from our other file
//alert("Welcome")
import { getRandomQuote } from "./quotes.js";

window.updateQuote = function(){
    const newQuote = getRandomQuote();

    //target the H1 quotes with id message
    let hMessage = document.getElementById("message");

    //update the message
    hMessage.innerHTML = newQuote;

    //trigger a simple "pop" animation bu toggling class
    hMessage.style.animation = 'none';

    hMessage.offsetHeight;
    //Trigger reflow

    hMessage.style.animation = 'pop 0.3s ease-out';

}





