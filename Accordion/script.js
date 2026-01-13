const show=document.getElementsByClassName("show")
const box=document.getElementsByClassName("box")
for(let i=0;i<show.length;i++)
{
show[i].addEventListener("click",()=>{
    box[i].classList.toggle("active")
    show[i].classList.toggle("rotated")
  
})
}