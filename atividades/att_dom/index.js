const img_main = document.getElementById("main");
const images = document.querySelectorAll("#low img");

images.forEach(img => {
    img.addEventListener("click", function() {
        document.querySelector("#main").src = this.src;
    });
})


