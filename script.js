console.log("Creative Dreams JavaScript is hopefully connected!");
const artButton = document.querySelector(".drop-btn");
const artBody = document.querySelector(".drop-body");

artButton.addEventListener("click", function() {
    artBody.classList.toggle("show");
});
