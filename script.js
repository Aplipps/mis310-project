console.log("Creative Dreams JavaScript is hopefully connected!");
const artButton = document.querySelector(".drop-btn");
const artBody = document.querySelector(".drop-body");

artButton.addEventListener("click", function() {
    artBody.classList.toggle("show");
});
const musicButton = document.querySelector(".music-btn");
const musicBody = document.querySelector(".music-body");

musicButton.addEventListener("click", function() {
    musicBody.classList.toggle("show");
});
const storytellingButton = document.querySelector(".storytelling-btn");
const storytellingBody = document.querySelector(".storytelling-body");

storytellingButton.addEventListener("click", function() {
    storytellingBody.classList.toggle("show");
});
