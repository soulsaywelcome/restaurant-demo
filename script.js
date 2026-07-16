
function toggleMenu(){

let nav=document.getElementById("nav");

if(nav.style.display==="block"){

nav.style.display="none";

}

else{

nav.style.display="block";

}

}



window.addEventListener("scroll",()=>{


let sections=document.querySelectorAll(".section");


sections.forEach(section=>{

let position=section.getBoundingClientRect().top;


if(position < window.innerHeight-100){

section.style.opacity="1";
section.style.transform="translateY(0)";

}

});


});



document.querySelectorAll(".section").forEach(section=>{

section.style.opacity="0";
section.style.transform="translateY(40px)";
section.style.transition="all .8s ease";

});
