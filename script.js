
function scrollToStory() {

    document.getElementById("story").scrollIntoView({
        behavior: "smooth"
    });

}



function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        Math.random() * 15 + 12 + "px";

    heart.style.animationDuration =
        Math.random() * 5 + 5 + "s";

    document.body.appendChild(heart);


    setTimeout(() => {

        heart.remove();

    }, 10000);

}




setInterval(createHeart, 1200);
