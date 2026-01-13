//fetching using fetch method
const postListContainer = document.querySelector(".posts-list-container");

function fetchMethod() {
  const fetchReq = fetch("https://api.thecatapi.com/v1/images/search", {
    method: "GET",
  });
  fetchReq
    .then((response) => response.json())
    .then((result) => displayResult(result))
    .catch((e) => console.log(e));
}
fetchMethod()
function displayResult(item)  
{
   postListContainer.innerHTML=item.map((items)=>
  
   `<img src="${items.url}" alt="Photo of cat" />`
)
}