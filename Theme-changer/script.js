var button=document.querySelector("button")
var main=document.querySelector(".main")
button.addEventListener("click",()=>{
    main.classList.toggle("main-dark")
    button.classList.toggle("button-dark")
})