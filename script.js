// Loading Screen
setTimeout(function () {
    document.getElementById("loader").style.display = "none";
    document.getElementById("main").style.display = "flex";

    document.getElementById("startBtn").addEventListener("click", function () {

    const music = document.getElementById("bgMusic");
    music.volume = 1;
    music.play();

    showCountdown();
});
}, 3000);

// Start Button
document.getElementById("startBtn").addEventListener("click", function () {
    showCountdown();
});

// Countdown
function showCountdown() {
    document.querySelector(".container").innerHTML = `<h1 id="count">3</h1>`;

    let count = 3;

    let timer = setInterval(function () {
        count--;

        if (count > 0) {
            document.getElementById("count").innerHTML = count;
        } else {
            clearInterval(timer);
            showMemory1();
        }
    }, 1000);
}

// Memory 1
function showMemory1() {

    document.querySelector(".container").innerHTML = `
        <h1></h1>

        <img src="images/photo4.jpeg" class="memory-photo">

        <p>EE Photo orma ndo mister


        aadytt irfaa ninte photo thannath 😌🌝❤️</p>

        <button onclick="showMemory2()">Next ➜</button>
    `;
}

// Memory 2
function showMemory2() {

    document.querySelector(".container").innerHTML = `
        <h1></h1>

        <img src="images/photo5.jpeg" class="memory-photo">

        <p>kore screenshot indd muthee </p>
        <p>ellumm barum bayye</p>

        <button onclick="showMemory3()">Next ➜</button>
    `;
}

// Memory 3
function showMemory3() {

    document.querySelector(".container").innerHTML = `
        <h1></h1>

        <img src="images/photo6.jpeg" class="memory-photo">

        <p>Aadythe AI photo+ Anne puchich vitte photo</p>
<p>marakkoolaaaa muthee<p>
        <button onclick="showMemory4()">Next ➜</button>
    `;
}

// Memory 4
function showMemory4() {

    document.querySelector(".container").innerHTML = `
        <h1></h1>

        <img src="images/photo7.jpeg" class="memory-photo">

        <p>Ninkk ishttaaittlmklm ankk ishttaainn ee photo</p>
        </p>bengaali paat ittitt indayinaa photo</p>
<button onclick="showMemory5()">Next ➜</button>
        
    `;
}
// Memory 5
function showMemory5() {

    document.querySelector(".container").innerHTML = `
        <h1></h1>

        <img src="images/photo8.jpeg" class="memory-photo">

        <p>Ann umma vechath orma nda carnn</p>
        </p>ath kayjhtt aakith orma ndaa</p>
        </p>IT WAS HEAVEN🥵🫠</p>
        </p>Ann ijj ante madeel kednnttaambomm ninte kavil vcha ummaa .IT WAS A DEEP ONE</p>
<button onclick="showMemory6()">Next ➜</button>
        
    `;
}
 // Memory 5
function showMemory6() {

    document.querySelector(".container").innerHTML = `
        <h1></h1>

        <img src="images/image9.jpeg" class="memory-photo">

        <p>Ankk enth aryila sappuu ee screensht nallishttaaa</p>
        </p>Enth paang ndaryooo ee photol njn veenoyii sappuu eeel nallonmm😻</p>
<button onclick="showMemory7()">Next ➜</button>
        
    `;
}
function showMemory7() {

    document.querySelector(".container").innerHTML = `
        <h1></h1>

        <img src="images/image10.jpeg" class="memory-photo">

        <p>ith vaaychappo kittyee samadanm nth aryo sappu ninkk</p>
        </p>I felt safe in your hands</p>
<button onclick="showLoveLetter()">Next ➜</button>
        
    `;
}
 
 
 function showLoveLetter() {

    document.querySelector(".container").innerHTML = `
        <h1>KORCH KARYNGHL PARAYATTA</h1>

        <p id="letter"></p>

        <button onclick="showRestart()">AAYINNA ❤️</button>
    `;

    const letter = `Ante sappu kunjhii,

Pinnilleeeee ankk ntha ariyoolaaa... ninne nalishttaaaa. Namma kettoo illeennonnm ankk aryoolaaaa annaaa njn kaathninnolummmm. Nthnn areelaneee nmmle wavelength onn ayathondaanoo ath nmmle vibe onnaythond aanoo nthooo nintekkee nikkaan nalla paang ndd. Ankk ijj possessivness adikknee kaanan nth ishttaaryoo. Enghnaa sappu ankk ninne kittyeee.. allhnmm ankk ijj illaandd kayylaaa. Ellumm ishttanneee pakshe aaa eeeee reply maathrom ishttullaaa. Onn oyvaakikkoodee aa eeee pryne saanam. Pinnilleeee ijj paavaaa sappuuu. IJJ chodikkallaa sappuuu. Pinnilee LUVYOUUUU ❤️`;

    let i = 0;

    function typeWriter() {

        if (i < letter.length) {

            if (letter.charAt(i) === "\n") {
                document.getElementById("letter").innerHTML += "<br>";
            } else {
                document.getElementById("letter").innerHTML += letter.charAt(i);
            }

            i++;
            setTimeout(typeWriter, 40);
        }
    }

    document.getElementById("letter").innerHTML = "";
    typeWriter();
}
function showRestart() {

    document.querySelector(".container").innerHTML = `
        <h1>PINILLEEE ANNOD MUNDOO </h1>

        <button onclick="showEnding()">EEEE ❤️</button>
    `;
}

function showEnding() {

    const music = document.getElementById("bgMusic");
    music.pause();

    document.querySelector(".container").innerHTML = `
        <div class="ending">

            <h1> Sappuuchaaaaaaa ❤️</h1>

            <h2>Cringe aayinooo 😶‍🌫️♾️</h2>

            
            

            <h1> appo sheriii 🫶</h1>

            <button onclick="location.reload()">
                inim kaanannki nekkikoo🥱
            </button>

        </div>
    `;
}
// Floating Hearts

setInterval(() => {

    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (20 + Math.random() * 25) + "px";

    document.getElementById("hearts").appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);

}, 500);
// Romantic Rain

setInterval(() => {

    const drop = document.createElement("div");

    drop.className = "drop";

    drop.style.left = Math.random() * 100 + "vw";
    drop.style.animationDuration = (0.5 + Math.random()) + "s";

    document.getElementById("rain").appendChild(drop);

    setTimeout(() => {
        drop.remove();
    }, 2000);

}, 50);
setInterval(() => {
    const firefly = document.createElement("div");
    firefly.className = "firefly";

    firefly.style.left = Math.random() * 100 + "vw";
    firefly.style.top = Math.random() * 100 + "vh";

    document.getElementById("fireflies").appendChild(firefly);

    setTimeout(() => {
        firefly.remove();
    }, 8000);

}, 300);


function startLetter(){

    document.getElementById("loveLetter").innerHTML="";

    let i = 0;

    function type(){

        if(i < letterText.length){

            document.getElementById("loveLetter").innerHTML += letterText.charAt(i);
            i++;

            setTimeout(type,40);
        }

    }

    type();

}