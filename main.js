let star=document.getElementById("star")
let moon=document.getElementById("moon")
let mou3=document.getElementById("mou3")
let mou4=document.getElementById("mou4")
let riv=document.getElementById("riv")
let boat=document.getElementById("boat")
let mountain=document.getElementById("mountain")
let button=document.getElementById("button")
let abdo =document.querySelector(".abdo")

console.log(scrollY);

onscroll=function(){
    let value =scrollY;
   star.style.left=value+"px"
   moon.style.top=value *4 +"px"
   mou3.style.top=value *2+"px"
   mou4.style.top=value *1.5+"px"
   riv.style.top=value +"px"
   boat.style.top=value +"px"
   boat.style.left=value *3 +"px"
   abdo.style.fontSize=value +"px"
   if(value>=67){
    abdo.style.fontSize=67 +"px"
    abdo.style.position="fixed"
    if(value>=409){
        abdo.style.display="none"

    }else{
        abdo.style.display="block" 
    }
    if(value>=104){
        this.document.querySelector(".main").style.background="linear-gradient(#376281,#10001f)"
    }else{
        this.document.querySelector(".main").style.background="linear-gradient(#200016,#10001f)"

    }
    if(value>=576){
        this.document.querySelector("nav").style.display="none"
        this.document.getElementById("button").style.display="block"
        this.document.getElementById("button").style.position="fixed"
    }else{
        this.document.querySelector("nav").style.display="flex"
        this.document.getElementById("button").style.display="none"

    }   
   }   
}

function up(){
    scroll({
        top:0,
        behavior:"smooth"
       
    })
}

const toggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

toggle.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});


function up() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
