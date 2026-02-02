let leftbtn = document.getElementById("left_button");

let rightbtn = document.getElementById("right_button");

let container = document.getElementById("scroll_container");

let boxes = document.querySelectorAll(".containers");

let numbers = document.querySelectorAll(".numbers");

let i=0;

boxes[i].style.transform = "scale(1.1)";
boxes[i].style.boxShadow="0px 0px 10px white";
numbers[i].style.webkitTextStroke="0.1px white";
numbers[i].style.color="transparent"

rightbtn.addEventListener("click",()=>{
    boxes[i].style.transform="scale(1)";
    boxes[i].style.boxShadow="none";
    i++;
    
    if(i>=boxes.length){
        i=boxes.length-1;
    }
    
    container.scrollLeft+=280;
    boxes[i].style.transform="scale(1.1)";
    boxes[i].style.boxShadow="0px 0px 10px white";
    numbers[i].style.color="transparent"
    numbers[i].style.webkitTextStroke="0.1px white";
})

leftbtn.addEventListener("click",()=>{
    boxes[i].style.transform="scale(1)";
    boxes[i].style.boxShadow="none";
    i--;
    
    if(i<0){
        i=0;
    }
    
    container.scrollLeft-= 280;
    boxes[i].style.transform="scale(1.1)";
    numbers[i].style.color="white"
    numbers[i].style.webkitTextStroke="none";
    boxes[i].style.boxShadow="0px 0px 10px white";
})