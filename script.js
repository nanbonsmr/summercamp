const images = [
    "images/image1.jpg",
    "images/image2.jpg",
    "images/image3.jpg",
    "images/image4.jpg",
    "images/image5.jpg"
];

let currentIndex = 0;

const sliderImage = document.getElementById("slider-image");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

function showImage(i){
    sliderImage.src = images[i];
}

nextBtn.addEventListener("click", function(){

    currentIndex++;

    if(currentIndex >= images.length){
        currentIndex = 0;
    }

    showImage(currentIndex);

});

prevBtn.addEventListener("click", function(){

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = images.length - 1;
    }

    showImage(currentIndex);

});