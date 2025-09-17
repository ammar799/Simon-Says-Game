let gameSeq = [];
let userSeq = [];
let buttons = ["red","yellow","green","blue"];
let start = false;
let level = 0;
let h3 = document.querySelector("h3"); // access

document.addEventListener("keypress",function(event){
    if(start == false){
        console.log("Game Started");
        console.log(event.key);
        start = true;

        levelUp();
    }
});

function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

function levelUp(){
    userSeq = [];
    level++;
    h3.innerText = `Level ${level}`;
    //random button
    let randomIndex = Math.floor(Math.random()*3);
    let randomColor = buttons[randomIndex];
    let randomButton = document.querySelector(`.${randomColor}`)
    gameSeq.push(randomColor);
    console.log("Game Sequence",gameSeq);
    gameFlash(randomButton);
}

let allbtns = document.querySelectorAll(".btn");
function btnPress(){
    let clickedBtn = this;
    userFlash(clickedBtn);
    
    userColor = clickedBtn.getAttribute("id");
    console.log(userColor); 
    userSeq.push(userColor);
    console.log("User sequence",userSeq);

    check(userSeq.length-1);
}
for(i of allbtns){
    i.addEventListener("click",btnPress);
}

function check(index){
    //let index = level-1;

    if(userSeq[index] === gameSeq[index]){
        if(userSeq.length==gameSeq.length){
            setTimeout(levelUp,1000);
        }
    }
    else{
        console.log("Game Over");
        h3.innerHTML = `Game Over! Your Score is <b>${level}</b> <br> Press any key on keyboard to restart`;
        document.querySelector("body").style.backgroundColor = "Red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor = "White";
        },200);
        restart();
    }
}

function restart(){
    start = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}