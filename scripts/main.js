document.getElementById("btn1").addEventListener("click", function(){
    document.getElementById("title").textContent="Hello Lesego Lindiwe!";
    document.getElementById("title").style.fontSize="30px";
});

document.getElementById("btn2").addEventListener("click", function(){
    document.querySelector("body").style.backgroundColor="pink";
});

document.getElementById("btn3").addEventListener("click",function(){
    if (document.getElementById("info").style.display=="none"){
        document.getElementById("info").style.display="block";
    }
    else{
        document.getElementById("info").style.display="none";
    }
});

document.getElementById("btn4").addEventListener("click", function(){
    document.getElementsByClassName("heading")[0].style.color="blue";
    document.getElementsByClassName("heading")[1].style.color="green";
});

let count=0;
document.getElementById("btn5").addEventListener("click", function(){
    count--;
    document.getElementById("count").textContent=count;
});
document.getElementById("btn6").addEventListener("click", function(){
    count++;
    document.getElementById("count").textContent=count;
});

let score=0;
document.querySelectorAll(".answer").forEach(button=>{
button.addEventListener("click", function(){
    if(button.textContent==="Paris"){
        document.getElementById("result").textContent="Correct";
        document.getElementById("result").style.color="green";
        document.getElementById("score").textContent=1;
    }
    else{
        document.getElementById("result").textContent="Incorrect";
        document.getElementById("result").style.color="red";
        document.getElementById("score").textContent=-1;
    }
});
});