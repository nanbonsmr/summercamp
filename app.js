const images = [
    "images/image1.jpg",
    "images/image2.jpg",
    "images/image3.jpg",
    "images/image4.jpg",
    "images/image5.jpg"
];

let currentindex = 0; 

const sliderImage = document.getElementById("slider-image");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

function showImage(index){
    