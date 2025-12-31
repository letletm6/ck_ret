let messages = ["aba bakit?", "aa damot!", "aba, sure ka na dyan?", "kakarmahin!!!", "isusumpa!", "di mo na q crush? :<", "sige ka, iiyak ako :<", "don’t break my hearteu T^T"];
let noCount = 0;
let noButton = document.getElementById("no");
let yesButton = document.getElementById("yes");
let messageText = document.getElementById("message");

noButton.addEventListener("click", rejectLove);
yesButton.addEventListener("click", acceptLove);

function rejectLove() {
    if (noCount < messages.length) {
        messageText.innerText = messages[noCount];
        noCount++;
        noButton.style.transform = `scale(${1 - noCount * 0.1})`;
        yesButton.style.transform = `scale(${1 + noCount * 0.1})`;
    }
    if (noCount === messages.length) {
        noButton.style.display = "none";
    }
}

function acceptLove() {
    document.getElementById("valentine").innerHTML = `
        <img src="https://media1.tenor.com/images/ba0ebcc3058033f843fb336a494a89ae/tenor.gif?itemid=14105358" class="gif">
        <div class="question">
        
        <b><br> at dahil crush mo aq :P... hello my baby, mikmik, kim, mekmekans, and my baby shark!</br></b>
        <p><br>  I've been thinking about this so much lately. baby, you know how much I like you.</br> 
        <br>     I cherish you a loooooot, you are my greatest unexpected gift, and I feel so blessed to have you.</br>
        <br>     wala na akong masabi pa, sobrang saya ko na nakilala kita. thank you for being with me through my ups and downs.</br> 
        <br> and I promise to be with you through your ups and downs, sabay nating labanan ang mundo kasi ako si batman HA HA HA HA! </br> 
        <br>     I badly wanna ask this question... kim, can I court you? (bawal humindi at kakarmahin 😛)</br> </p>
        
        <br>kidding aside, I will respect and be happy with whatever answer you'll give me.^_^ </br></div>
    `;
    launchConfetti();
    startHeartRain();
}

function launchConfetti() {
    var duration = 3 * 1000;
    var end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    })();
}

function startHeartRain() {
    const heartContainer = document.getElementById("heart-container");
    setInterval(() => {
        let heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heartContainer.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 5000);
    }, 300);
}
