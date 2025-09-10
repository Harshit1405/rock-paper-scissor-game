//score track krne ke liye kr rhe hai
let playerscore = 0;
let computerscore = 0;
// ye wala function computer ki choice rendom junret krta hai 
function getcomputerchoice() {
    const choices = ['Rock', 'Paper', 'Scissor'];
    const rendomindex = Math.floor(Math.random() * choices.length);
    return choices[rendomindex];
}
// jb player koi choice karta hai tb ye function chalege 
function playGame(playerchoice) {
    const computerchoice = getcomputerchoice(); //computer ki chice ko lene ke liye ye function liya hai
    //html page me choices show karne ke liye 
    document.getElementById("playerchoice").textContent = " Playerchoice:" + playerchoice;
    document.getElementById("computerchoice").textContent = "Computerchoice:" + computerchoice;
    //get result
    let result = "";

    if (playerchoice === computerchoice) {
        result = "it's match Draw!";

    }
    else if (
        playerchoice === 'Rock' && computerchoice === 'Scissor' ||
        playerchoice === 'Paper' && computerchoice === 'Rock' ||
        playerchoice === 'Scissor' && computerchoice === 'Paper'
    ) {
        result = "You Win!";
        playerscore++  //player ka score badhega 
    }

    else {
        result = "Computer is win!"
        computerscore++  //computer ka score badhega 
    }

    //score or result ko page pr update krne ke liye
    document.getElementById('playerscr').textContent="Playerscore:" +playerscore;
    document.getElementById('computerscr').textContent="Computerscore:" +computerscore;
    document.getElementById('result').textContent=result;

}
// game ko restart karne ke liye ye function hai
document.getElementById('Restart').addEventListener("click",function(){
    playerscore=0;
    computerscore=0;
    document.getElementById("playerscr").textContent="Player score: 0" ;
    document.getElementById("computerscr").textContent="Computer score: 0";
    document.getElementById("playerchoice").textContent="";
    document.getElementById("computerchoice").textContent="";
    document.getElementById("result").textContent="";


})