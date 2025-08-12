// var a=document.getElementById("message");
// a.innerHTML="javascript"
// a.style.color="blue"

// var a=document.getElementsByClassName("view");
// a[1].innerHTML="explorer"

// var a=document.getElementsByName("text")[0];
// var b=document.getElementById("output");
// function message(){
//     b.innerHTML="haii "+a.value

// }

// var a=document.querySelectorAll("h1");
// a[0].innerHTML="hello..."
// a[1].style.color="pink"
// a[2].innerHTML="heyy css!!!!"

// var a=document.querySelector("#e");
// a.innerHTML="select a number"

// var heading=document.createElement("h1");

// function create(){
//     heading.textContent="helloo!!!!"
//     document.body.appendChild(heading);

// }
// function remove(){
//     heading.remove()
// }

var heading=document.getElementById("head");
var btn=document.getElementById("btn");


btn.addEventListener("click", changecolor);
heading.addEventListener("mouseover" , changebeg);
heading.addEventListener("mouseleave", removebg);

function changecolor(){
    heading.style.color="red";
}

function changebeg(){
    heading.style.color="red";
}

function removebg(){
    heading.style.backgroundColor=" ";
}


