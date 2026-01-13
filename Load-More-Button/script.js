const productsContainer = document.querySelector(".products");
const loadMore = document.querySelector("button");
var currentItem=0;
async function fetchProducts(currentItem) {
  try {
    const response = await fetch(
      `https://dummyjson.com/products?limit=10&skip=${currentItem===0?0:currentItem*10}&select=title,price,description,thumbnail`,
      { method: "GET" }
    );
    const data = await response.json();
    console.log(data)
    displayProducts(data.products); // 👈 use data.products
  } catch {
    console.log("Error");
  }
}

function displayProducts(products) {
  products.forEach(productItem => {
    const productWrapper = document.createElement("div");
    const thumbnail = document.createElement("img");
    const title = document.createElement("h1");
    const description = document.createElement("p");
    const price = document.createElement("h2");

    title.textContent = productItem.title;
    thumbnail.src = productItem.thumbnail;
    description.textContent = productItem.description;
    price.textContent = `$${productItem.price}`;
    
    productWrapper.appendChild(title);
    productWrapper.appendChild(thumbnail);
    productWrapper.appendChild(description);
    productWrapper.appendChild(price);
    
    productsContainer.appendChild(productWrapper);
    productWrapper.className="productWrapper"
    thumbnail.className="thumbnail"
  
  });
}

loadMore.addEventListener("click",()=>{
  fetchProducts(currentItem=currentItem+1)
}
)

fetchProducts(currentItem)
