//fetch using XHR
const postListContainer=document.querySelector(".posts-list-container")


function fetchUsingXHR(){
  const xhr = new XMLHttpRequest();
  xhr.open('GET','https://dog.ceo/api/breeds/image/random')
  xhr.responseType='json'
  xhr.send();
  xhr.onload=()=>{
    if(xhr.status===200)
    {
      displayResult(xhr.response)
      
    }
    else
    {
      console.log("Error")
    }
  }
}
function displayResult(post)
{
 postListContainer.innerHTML=
    `<div class="item">
  <img src="${post.message}" />
    </div>`
}
fetchUsingXHR()
