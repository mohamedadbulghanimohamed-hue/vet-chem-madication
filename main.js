let images = document.querySelectorAll(".slider .images img");

let counte = 0;
setInterval(function () {
    images.forEach((image) => {
        image.classList.remove("active");
    });
    images[counte].classList.add("active");
    counte++;
    if (counte == images.length) {
        counte = 0;
    }
},3000); 


const products = document.querySelectorAll(".main .product");

const observer4 = new IntersectionObserver((entries) => {
    for (let i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
            entries[i].target.classList.add("top");
        }else {
            entries[i].target.classList.remove("top");
        }
    };
});
products.forEach(card => {
    observer4.observe(card);
});