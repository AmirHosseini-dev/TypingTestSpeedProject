const theTimer = document.getElementById("timer");
const typingTextBox = document.getElementById("typingBox");
const textOrigin = document.getElementById("textOrginal").innerHTML ;
const resetButton = document.getElementById("resetBtn");

let timer = [0, 0, 0, 0];

let timerRun = false;

let interval;






//Timer

function leadingZero(time) {

    if (time <= 9) {
        time = "0" + time;
    }

    return time;
}

function runTimer() {

    let currentTime = leadingZero(timer[0]) + ":" + leadingZero(timer[1]) + ":" + leadingZero(timer[2]);

    theTimer.innerHTML = currentTime;

    timer[3]++;

    timer[0] = Math.floor(timer[3] / 100 / 60);
    timer[1] = Math.floor(timer[3] / 100) - (timer[0] * 60);
    timer[2] = Math.floor(timer[3] - (timer[1] * 100) - (timer[0] * 6000));
}


// function start(){

// let textLegth = typingTextBox.value.length;

// if(textLegth == 0){
// setInterval(runTimer, 10);
// }

// }

//TypingTextBox

typingTextBox.addEventListener("keypress", () => {
    let textLegth = typingTextBox.value.length;

    if (textLegth == 0 && !timerRun) {
        timerRun = true;
        interval = setInterval(runTimer, 10);
    }
});

// function spellCheck() {


//     let textEntered = typingTextBox.value;

//     let originTextMatch = textOrigin.substring(0, textEntered.length);


//     if (textEntered == textOrigin) {
//         // typingTextBox.classList.remove("border-black")
//         typingTextBox.classList.add("border-green-500");
//         clearInterval(interval);

//     } else if (textEntered == originTextMatch) {

//         typingTextBox.classList.add("border-yellow-500");
//     } else {

//         typingTextBox.classList.add("border-red-500");
//     }

// }

//checkText

typingTextBox.addEventListener("keyup", () => {
    let textEntered = typingTextBox.value;

    let originTextMatch = textOrigin.substring(0, textEntered.length);


    if (textEntered == textOrigin) {
        typingTextBox.style.backgroundColor = "green";
        clearInterval(interval);

    } else if (textEntered == originTextMatch) {

        typingTextBox.style.backgroundColor = "yellow";
    } else {

        typingTextBox.style.backgroundColor = "red";
    }
})


//resetButton

// function reset() {
//     clearInterval(interval);
//     interval = null;
//     timer = [0, 0, 0, 0];
//     timerRun = false;

//     typingTextBox.value = "";
//     theTimer.innerHTML = "00:00:00";
//     typingTextBox.style.backgroundColor = "white";
// }

resetButton.addEventListener("click", () => {
        clearInterval(interval);
    interval = null;
    timer = [0, 0, 0, 0];
    timerRun = false;

    typingTextBox.value = "";
    theTimer.innerHTML = "00:00:00";
    typingTextBox.style.backgroundColor = "white";
})
