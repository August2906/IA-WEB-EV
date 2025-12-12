//Cache the DOM

var body = document.querySelector("body");
var img = document.getElementById("png");
var ed = document.getElementById("edc");
var list = document.getElementById("lista");
var num = document.getElementById("nume");
var button = document.getElementById("change");
var an = document.getElementById("anNas");

//Add event listener

const d = new Date()
var year = d.getFullYear()

//button.addEventListener("click",Change);
an.addEventListener("mouseover",MouseOver);

//Define function

/*function Change() {

	ed.innerHTML = "Experiente:";
	num.innerHTML = "Game developer/Musician<br>505games";
	list.innerHTML = "<ul><li>Coduri scrise acasa</li><li>7 ani de scoala muzicala</li></ul>";
	img.src = "img/spiderman.png"

	body.style.color = "#4d4dff";
	body.style.fontFamily = "Times New Roman";
	body.style.backgroundColor = "#dddddd";

}*/

function MouseOver(){

	an.innerHTML = year - an.innerHTML

}

document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("monitorizare");
    const images = [
        "img/CPUIMG.png",
        "img/DISKIMG.png",
        "img/MEMORYIMG.png",
		"img/NETWORKIMG.png"
    ];

    let slideshowActive = false;
    let slideIndex = 0;
    let intervalID = null;

    container.addEventListener("dblclick", () => {
        if (slideshowActive) return;  // prevenim activarea repetată

        slideshowActive = true;

        // Ștergem imaginile inițiale
        container.querySelectorAll("img").forEach(img => img.remove());

        // Creăm o singură imagine pentru slideshow
        const slideshowImg = document.createElement("img");
        slideshowImg.id = "slideshow";
        slideshowImg.src = images[0];
        container.appendChild(slideshowImg);

        // Pornim slideshow-ul (3 secunde)
        intervalID = setInterval(() => {
            slideIndex = (slideIndex + 1) % images.length;
            slideshowImg.src = images[slideIndex];
        }, 3000);
    });
});
