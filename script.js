
let userscore = 0;
let compscore = 0;


const imgs = document.querySelectorAll(".img")
const msg = document.querySelector(".win-msg")
let userscorepara = document.querySelector(".you-score-num")
let compscorepara = document.querySelector(".comp-score-num")

let gencompchoice = () => {
    let choices = ["rock", "paper", "scissors"];
    let rand = Math.floor(Math.random() * 3);
    return choices[rand]

}




let playgame = (userchoice) => { 
    let compchoice = gencompchoice();

    if (userchoice === compchoice) {
        msg.innerText = "Game is Draw"
        msg.style.color = "white";


    } else {
        console.log(userchoice);
        console.log(compchoice);

        let userwins = true;
        if (userchoice === "rock") {
            userwins = compchoice === "paper" ? false : true;

        } else if (userchoice === "paper") {
            userwins = compchoice === "scissors" ? false : true;

        }
        else {
            userwins = compchoice === "rock" ? false : true;

        }
        winmsg(userwins, userchoice, compchoice)
    }

}



let winmsg = (userwins, userchoice, compchoice) => {
    if (userwins) {
        userscore++;
        userscorepara.innerText = userscore;
        msg.innerText = `You Win ${userchoice} beats ${compchoice}`
        msg.style.color = "green";

    } else {
        compscore++;
        compscorepara.innerText = compscore;
        msg.innerText = `You loose ${compchoice} beats ${userchoice}`
        msg.style.color = "red";
    }
}


imgs.forEach(e => {
    e.addEventListener("click", (evnt) => {
        const userchoice = e.getAttribute("id")
        playgame(userchoice)
    }
    )
});