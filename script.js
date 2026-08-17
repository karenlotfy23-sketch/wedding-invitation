// =========================
// VIEW INVITATION
// =========================

function scrollToGallery() {
    const gallery = document.getElementById("gallery");

    gallery.scrollIntoView({
        behavior: "smooth"
    });

    const music = document.getElementById("music");
    music.play();
}


// =========================
// CONTINUE TO RECEPTION
// =========================

const continueButton = document.getElementById("continueButton");

continueButton.addEventListener("click", function () {

    const reception = document.querySelector(".reception");

    reception.scrollIntoView({
        behavior: "smooth"
    });

});


// =========================
// GUEST BOOK
// =========================

function sendWish() {

    const nameInput = document.getElementById("guestName");

    const messageInput = document.getElementById("guestMessage");

    const wishesContainer = document.getElementById("wishes");


    const name = nameInput.value.trim();

    const message = messageInput.value.trim();


    // لو فيه خانة فاضية
    if (name === "" || message === "") {

        alert("Please write your name and your wishes ❤️");

        return;

    }


    // إنشاء الأمنيّة
    const wish = document.createElement("div");

    wish.className = "wish";


    const nameElement = document.createElement("strong");

    nameElement.textContent = name;


    const messageElement = document.createElement("p");

    messageElement.textContent = message;


    wish.appendChild(nameElement);

    wish.appendChild(messageElement);


    wishesContainer.appendChild(wish);


    // تفريغ الخانات
    nameInput.value = "";

    messageInput.value = "";

}
