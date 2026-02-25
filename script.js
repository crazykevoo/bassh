function enterSite() {
    document.getElementById("intro").style.display = "none";
    document.getElementById("main").classList.remove("hidden");

    const music = document.getElementById("music");
    const avatar = document.querySelector(".avatar");

    music.play();
    avatar.classList.add("music-active");

    music.onpause = function() {
        avatar.classList.remove("music-active");
    };

    music.onended = function() {
        avatar.classList.remove("music-active");
    };
}

function changePhoto(src) {
    document.getElementById("mainPhoto").src = src;
}