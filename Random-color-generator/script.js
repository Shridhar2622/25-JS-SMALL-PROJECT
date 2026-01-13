const Hex_Generate=document.getElementById("generate")
const Hex_value=document.getElementById("hex") 
const left=document.getElementById("left") 
const red=document.getElementById("red") 
const green=document.getElementById("green") 
const blue=document.getElementById("blue") 
const right=document.getElementById("right")
const generatergb=document.getElementById("generatergb")

const hex=()=>
{
   const hexvalues="ABCDEF0123456789"
    ans="#"
    for(let i=0;i<6;i++)
        {
            random=Math.floor(Math.random()*hexvalues.length)
            ans=ans+hexvalues.charAt(random)
        }
            Hex_value.innerText=ans;
            left.style.backgroundColor=`${ans}`

}

const rgbG=()=>{
    right.style.backgroundColor=`rgb(${red.value},${green.value},${blue.value})`
    document.getElementById("rgb").innerHTML=`rgb(${red.value},${green.value},${blue.value})`

}

[red, green, blue].forEach(slider => slider.addEventListener("input", rgbG));



const buttons = document.querySelectorAll("button");
buttons.forEach(btn => {
    btn.addEventListener("click", async () => {
        const value = document.querySelector("#hex").innerText;
        await navigator.clipboard.writeText(value);
    });
});

