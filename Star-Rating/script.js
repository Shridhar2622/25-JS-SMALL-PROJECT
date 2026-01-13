const stars = document.getElementsByClassName("star");
const result = document.getElementById("result");
let rating = -1; // stores clicked rating

for (let i = 0; i < stars.length; i++) {
  stars[i].addEventListener("mouseover", () => {
    for (let j = 0; j < stars.length; j++) {
      if (j <= i) {
        stars[j].style.color = "yellow";
      } else {
        stars[j].style.color = "black";
      }
    }
  });
  stars[i].addEventListener("mouseout",()=>{
    for(let k=0;k<stars.length;k++)
    {
        if(k>rating)
        {
            stars[k].style.color = "black";

        }
        else
        {
            stars[k].style.color = "yellow";

        }
    }
  })
  stars[i].addEventListener("click",()=>{
    rating=i
    result.innerHTML=i+1;

  })
}
