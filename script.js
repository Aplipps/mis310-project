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
const whyFilmButton = document.querySelector(".why-film-btn");
const whyFilmBody = document.querySelector(".why-film-body");

whyFilmButton.addEventListener("click", function() {
    whyFilmBody.classList.toggle("show");
});

const storiesButton = document.querySelector(".stories-btn");
const storiesBody = document.querySelector(".stories-body");

storiesButton.addEventListener("click", function() {
    storiesBody.classList.toggle("show");
});
