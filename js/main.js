const reachBtn = document.querySelector(".reachBtn");
const aboutBtn = document.querySelector(".aboutBtn");
const findBtn = document.querySelector(".findBtn");
const contactContent = document.querySelector(".contact-content");
const contactBtn = document.querySelectorAll(".contact-btn");
const navLink = document.querySelectorAll(".navbar-nav .nav-link");
const navProduct = document.querySelectorAll(".products .nav-link");
const productsContainer = document.querySelector(".products-container")




reachBtn.addEventListener("click", function () {
    contactContent.innerHTML = `
    
     <div class="row "> 
              <div class="col-6 h-100">
                <div class="image w-100">
                  <img src="images/necklace-cover.jpg" alt="" class="w-100">
                </div>
              </div>

              <div class="col-6 h-auto">
                <div class="form-controls h-100">
                  <label for="inputName" class="w-100">Your name</label>
                  <input type="text" id="inputName" class="w-100 mb-3" placeholder="Enter your name">
                   <label for="inputEmail" class="w-100">Your Email</label>
                  <input type="email" id="inputEmail" class="w-100 mb-3" placeholder="Enter your Email">
                   <label for="inputName" class="w-100">Your name</label>
                    <textarea id="inputName" rows="3" class="w-100 mb-3" placeholder="Enter your message"></textarea>

                    <button class="submit-btn btn">Submit</button>
                </div>
              </div>
            </div> 
    
    `
})


aboutBtn.addEventListener("click", function () {
    contactContent.innerHTML = `
    
         <div class="row">
              <div class="col-12">
                   <p class="fs-4 m-0 text-center mb-2">Who are we?</p>
                   <p class="fs-6 fw">We love making stuffs. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facere, exercitationem laborum, eaque aliquid rem delectus facilis eos culpa, accusantium maxime saepe magni voluptatem illum ut dicta quis quam reprehenderit. Maiores.
We love making stuffs. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Facere, exercitationem laborum, eaque aliquid rem delectus facilis eos culpa.</p>
              </div>
            </div> 
    
    `
})


findBtn.addEventListener("click", function () {
    contactContent.innerHTML = `
    
      <div class="row">
        <div class="col-12">
          <p class="m-0 fs-5 fw-semibold text-center mb-3">Let's drink a coffee together!</p>
          <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d77979.65162748775!2d4.83392109458948!3d52.35474979514094!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47c63fb5949a7755%3A0x6600fd4cb7c0af8d!2sAmsterdam%2C%20Hollanda!5e0!3m2!1str!2str!4v1628799479371!5m2!1str!2str" width="100%" height="450" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
        </div>
      </div>
    
    `
})



contactBtn.forEach((btn) => {
    btn.addEventListener("click", function () {
        const active = document.querySelector(".contact-btn.active")
        if (active) {
            active.classList.remove("active")
        }

        btn.classList.add("active")
    })
})



navLink.forEach((link) => {
    link.addEventListener("click", function () {
        const active = document.querySelector(".navbar .nav-link.active")
        if (active) {
            active.classList.remove("active")
        }

        link.classList.add("active")
    })
})


navProduct.forEach((link) => {
    link.addEventListener("click", function () {
        const active = document.querySelector(".products .nav-link.active")
        if (active) {
            active.classList.remove("active")
        }

        link.classList.add("active")
    })
})



async function getProduct() {
    try {
        const res = await fetch("https://dummyjson.com/products");
        const productsData = await res.json();
        console.log(productsData)
        displayProduct(productsData)
    }

    catch (error) {
        console.log(error)
    }
}


getProduct()



function displayProduct(productsData) {
    let products = "";

    for (let i = 0; i < productsData.products.length; i++) {
        products += `
           <div class="col-3 mb-4 d-flex flex-wrap">
    <div class="product-card ">
  <img src="${productsData.products[i].images[0]}" class="card-img-top w-100" alt="...">
  <div class="card-body w-100 d-flex flex-column justify-content-between">
    <h5 class="product-category">${productsData.products[i].category}</h5>
    <p class="product-desc">${productsData.products[i].title}</p>
    <p class="product-price">${productsData.products[i].price} <span></span></p>
    <div class="d-flex justify-content-center align-items-center">
 <a href="#" class="btn  add-btn ">Add to cart</a>
    </div>
   
  </div>
</div>
    </div>
           
           
           `
    }

    productsContainer.innerHTML = products;


}






