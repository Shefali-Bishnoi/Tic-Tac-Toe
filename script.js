const winner_window=document.querySelector(".winner_window")
const game_window=document.querySelector(".game_window")
const resetBtn=document.querySelector("#resetBtn")
const restartBtn=document.querySelector("#restartBtn")
const buttons=document.querySelectorAll(".btn");

const winning_patterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
]

buttons.forEach((button)=>{
    button.addEventListener("click",()=>{
        if(turnO)
        {
            button.innerText="O"
            turnO=false
        }
        else{
            button.innerText="X"
            turnO=true
        }
        button.disabled=true
        check_winner()
    })
})

function display_winner(winner){
    let text=`Winner is player ${winner}`
    document.querySelector("#winner_heading").innerText=text
    winner_window.classList.remove("hidden");
    game_window.classList.add("hidden")
}

function check_winner(){
    for (let pattern of winning_patterns){
        let pos1=buttons[pattern[0]].innerText
        let pos2=buttons[pattern[1]].innerText
        let pos3=buttons[pattern[2]].innerText
        console.log(pos1,pos2,pos3)
        if(pos1!="" && pos2!="" && pos3!="")
        {
            if(pos1===pos2 && pos2===pos3)
            {
                display_winner(pos1)
            }
        }
    }
}

function reset(){
    winner_window.classList.add("hidden");
    game_window.classList.remove("hidden");

    buttons.forEach((btn)=>{
        btn.innerText="";
        btn.disabled=false;
    });

    turnO=true;
}

resetBtn.addEventListener("click",reset);
restartBtn.addEventListener("click",reset)

let turnO=true;


