
const music = document.getElementById("bgMusic");
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const popup = document.getElementById("popup");
const card = document.getElementById("card");
const success = document.getElementById("success");

let yesScale = 1;

const messages = [
    "🥺 Please...",
    "💖 Ek Baar Soch Lo...",
    "😭 Itni Bhi Kya Narazgi...",
    "🌹 Please Forgive Me...",
    "❤️ Maan Jao Na...",
    "🥹 Sorry Yaar...",
    "🙏 Last Chance Please...",
    "💞 Dil Se Sorry..."
];

// Starting Position
noBtn.style.left = "60%";
noBtn.style.top = "60%";

function moveNoButton(){

    const padding = 20;

    const btnWidth = noBtn.offsetWidth;
    const btnHeight = noBtn.offsetHeight;

    const maxX = window.innerWidth - btnWidth - padding;
    const maxY = window.innerHeight - btnHeight - padding;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    // Yes button grow
    yesScale += 0.15;
    yesBtn.style.transform = `scale(${yesScale})`;

    // Popup
    popup.innerHTML =
        messages[Math.floor(Math.random()*messages.length)];

    popup.style.opacity = "1";

    setTimeout(()=>{
        popup.style.opacity="0";
    },1000);

}

// Mouse aate hi bhaage
noBtn.addEventListener("mouseenter", moveNoButton);

// Click par bhi bhaage
noBtn.addEventListener("click", function(e){
    e.preventDefault();
    moveNoButton();
});

// YES CLICK
yesBtn.onclick = function(){
music.play();
    card.style.display = "none";
    noBtn.style.display = "none";

    success.style.display = "block";

    createHearts();

}

// Hearts
function createHearts(){

    setInterval(()=>{

        const heart = document.createElement("div");

        heart.className = "heart";

        heart.innerHTML = Math.random() > 0.5 ? "❤️" : "🌸";

        heart.style.left = Math.random()*100 + "vw";

        heart.style.top = "100vh";

        heart.style.fontSize = (20 + Math.random()*30) + "px";

        document.body.appendChild(heart);

        setTimeout(()=>{
            heart.remove();
        },5000);

    },200);

}