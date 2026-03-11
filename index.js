let boxes = document.querySelectorAll(".box");
let msg = document.querySelector("#msg");
let btn1 = document.querySelector("#btn1");
let btn2 = document.querySelector("#btn2");
//let hide = document.querySelector(".hide");
let turn = "true";
btn1.addEventListener("click",() =>{
    turn = "true";
    msg.classList.add("hide");
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
})
btn2.addEventListener("click",() => {
    turn = "true";
    for(let box of boxes){
        box.disabled = false;
        box.innerText="";
    }
})
//console.log(boxes)
const arr = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const disable = () =>{
   for(let box of boxes){
    box.disabled = true;
   }
};
const showWinner = (winner) =>{
     msg.innerText = `CONGRATULATIONS, WINNER IS ${winner}`;
     msg.classList.remove("hide");
     disable();
};
const checkWinner = () =>{
    for(let i of arr){
        //console.log(i);
        //console.log(i[0],i[1],i[2]);
        //console.log(boxes[i[0]].innerText,boxes[i[1]].innerText,boxes[i[2]].innerText);
        let pos1 = boxes[i[0]].innerText;
        let pos2 = boxes[i[1]].innerText;
        let pos3 = boxes[i[2]].innerText;
        if(pos1 !="" && pos2 !="" && pos3 != ""){
            if(pos1 === pos2 && pos2 === pos3){
                console.log("winner",pos1);
                showWinner(pos1);
            } 
        }
    }
};
boxes.forEach((box) =>{
    box.addEventListener("click",()=>{
        if(turn === "true"){
            box.innerText = "O";
            turn = "false";
        }
        else{
            box.innerText = "X";
            turn = "true";
        }
        box.disabled = true;
        checkWinner();
    });
});