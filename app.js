var display = document.getElementById("display");
var numBtns = document.querySelectorAll(".num");
var operators = document.querySelectorAll(".op");
var equalBtn = document.getElementById("equal")

var numArr = Array.from(numBtns);
var opArr = Array.from(operators);
var num1 ;
var num2 ;
var op = ""
numArr.forEach((btn)=>{
    btn.addEventListener("click",()=>{

         display.innerText += btn.innerText;
    
    })
})

opArr.forEach((opBtn)=>{
opBtn.addEventListener("click",()=>{
    num1 = parseFloat(display.innerText);
    op = opBtn.innerText;
    display.innerText += opBtn.innerText;
})
})

equalBtn.addEventListener("click",()=>{
if(num1 != null){
    num2 = parseFloat(display.innerText.slice(num1.toString().length+1,display.innerText.length+1));
    var res = operator(op,num1,num2)
    display.innerText = res
}
})

document.getElementById("delBtn").addEventListener("click",()=>{
    display.innerText = display.innerText.slice(0,display.innerText.length-1);
})
document.getElementById("acBtn").addEventListener("click",()=>{
    display.innerText = "";
})

function operator(op,a,b){
if(op=="+"){
    return a+b
}
else if(op=="-"){
    return a-b
}
else if(op=="*"){
    return a*b
}
else if(op=="/"){
    return a/b
}
}