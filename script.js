/* ==========================================
   DATA ANGGOTA
========================================== */

const siswa = [

{nama:"Anjang Rahsa Prabeswari",foto:"img/01_Anjang Rahsa Prabeswari.jpg"},
{nama:"Callista Effie Az_zahra",foto:"img/02_Callista Effie Az_zahra.jpg"},
{nama:"Elang Pandu Ramadhan",foto:"img/03_Elang Pandu Ramadhan.jpg"},
{nama:"Eldora Kholisyah",foto:"img/04_Eldora Kholisyah.jpg"},
{nama:"Fatih Ahmad Majid",foto:"img/05_Fatih Ahmad Majid.jpg"},
{nama:"Fatimah Fardhatul Janah",foto:"img/06_Fatimah Fardhatul Janah.jpg"},
{nama:"Khayyarah Alimah Rafidah Arwie",foto:"img/07_Khayyarah Alimah Rafidah Arwie.jpg"},
{nama:"Laili Fauziyah Anwar",foto:"img/08_Laili Fauziyah Anwar.jpg"},
{nama:"Latif Praditya",foto:"img/09_Latif Praditya.jpg"},
{nama:"Mayang Sekar Nirmalasari",foto:"img/10_Mayang Sekar Nirmalasari.jpg"},
{nama:"Merdiko Hutama Putra",foto:"img/11_Merdiko Hutama Putra.jpg"},
{nama:"Mohammad Abhinaya Pradipta",foto:"img/12_Mohammad Abhinaya Pradipta.jpg"},
{nama:"Muhammad Rakha Khoirudin Praditya",foto:"img/13_Muhammad Rakha Khoirudin Praditya.jpg"},
{nama:"Naila Puri Ramadhani",foto:"img/14_Naila Puri Ramadhani.jpg"},
{nama:"Na'imatul Elsa Farida",foto:"img/15_Na_imatul Elsa Farida.jpg"},
{nama:"Najla Inas Purnomo",foto:"img/16_Najla_ Inas Purnomo.jpg"},
{nama:"Nalendra Akbar Bayushagara",foto:"img/17_Nalendra Akbar Bayushagara.jpg"},
{nama:"Nindya Galuh Khareinina",foto:"img/18_Nindya Galuh Khareinina.jpg"},
{nama:"Qorin Amalia Putri",foto:"img/19_Qorin Amalia Putri.jpg"},
{nama:"Ragil Putri Anjani",foto:"img/20_Ragil Putri Anjani.jpg"},
{nama:"Rahma Aulia",foto:"img/21_Rahma Aulia.jpg"},
{nama:"Rayya Aisyah Natalia",foto:"img/22_Rayya Aisyah Natalia.jpg"},
{nama:"Safira Nur Hanifah",foto:"img/23_Safira Nur Hanifah.jpg"},
{nama:"Satria Bahri Rangga Utama",foto:"img/24_Satria Bahri Rangga Utama.jpg"},
{nama:"Shabrina Nafisah Syiham",foto:"img/25_Shabrina Nafisah Syiham.jpg"},
{nama:"Shahana Uliya Ulfa",foto:"img/26_Shahana Uliya Ulfa.jpg"},
{nama:"Talitha Vivia Anindya",foto:"img/27_Talitha Vivia Anindya.jpg"},
{nama:"Vadhil Abbeluv Kanaka",foto:"img/28_Vadhil Abbeluv Kanaka.jpg"},
{nama:"Viola Ratna Ningsih",foto:"img/29_Viola Ratna Ningsih.jpg"},
{nama:"Vira Kirana Puspasetyani",foto:"img/30_Vira Kirana Puspasetyani.jpg"},
{nama:"Wildan Abkar Dewantara",foto:"img/31_Wildan Abkar Dewantara.jpg"},
{nama:"Wildan Nur Hidayat",foto:"img/32_Wildan Nur Hidayat.jpg"},
{nama:"Zahrhotusita Putri Rakhman",foto:"img/33_Zahrhotusita Putri Rakhman.jpg"},
{nama:"Zaidah Ulinnuha",foto:"img/34_Zaidah Ulinnuha.jpg"},
{nama:"Zulfatur Rohmah",foto:"img/35_Zulfatur Rohmah.jpg"},
{nama:"Zumroti Torin Aulia",foto:"img/36_Zumroti Torin Aulia.jpg"}

];

/* ==========================================
   TAMPILKAN ANGGOTA
========================================== */

const grid = document.getElementById("students");

if(grid){

    siswa.forEach(data=>{

        grid.innerHTML += `
        <div class="student fade">

            <div class="photo-frame">
                <img src="${data.foto}" alt="${data.nama}">
            </div>

            <h3>${data.nama}</h3>

        </div>
        `;

    });

}

/* ==========================================
   POPUP FOTO
========================================== */

const popup=document.getElementById("popup");
const popupImg=document.getElementById("popup-img");
const popupName=document.getElementById("popup-name");
const close=document.getElementById("close");
// Semua gambar bisa diklik
function aktifkanPopupFoto(){

    document.querySelectorAll("img").forEach(img=>{

        img.style.cursor="zoom-in";

        img.onclick=()=>{

            popup.style.display="flex";
            popupImg.src=img.src;

            popupName.style.display="none";

        };

    });

}

aktifkanPopupFoto();

close.onclick=()=>{
    popup.style.display="none";
}

popup.onclick=(e)=>{
    if(e.target===popup){
        popup.style.display="none";
    }
}
close.onclick=()=>{

    popup.style.display="none";

}

popup.onclick=(e)=>{

    if(e.target===popup){

        popup.style.display="none";

    }

}

/* ==========================================
   LOADING
========================================== */
window.addEventListener("load",()=>{

    const logo = document.querySelector("#loading h1");

    logo.style.animation = "netflixIntro 2.5s ease";

    setTimeout(()=>{

        document.getElementById("loading").style.opacity="0";

        setTimeout(()=>{
            document.getElementById("loading").style.display="none";
        },600);

    },2500);

});
/* ==========================================
   NAVBAR EFFECT
========================================== */

window.addEventListener("scroll",()=>{

    const nav=document.querySelector("nav");

    if(window.scrollY>80){

        nav.style.background="#111";

    }else{

        nav.style.background="rgba(0,0,0,.55)";

    }

});

/* ==========================================
   SCROLL ANIMATION
========================================== */

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:0.2
});

document.querySelectorAll(".fade").forEach(el=>{

observer.observe(el);

});
/* ==========================================
   TYPING HERO
========================================== */

const heroTitle = document.querySelector(".hero h1");

if(heroTitle){

const text = heroTitle.innerText;

heroTitle.innerText = "";

let i = 0;

function typing(){

    if(i < text.length){

        heroTitle.innerHTML += text.charAt(i);

        i++;

        setTimeout(typing,70);

    }

}

typing();

}

/* ==========================================
   PARALLAX VIDEO
========================================== */

/* ==========================================
   BACKGROUND VIDEO TETAP
========================================== */


/* ==========================================
   AUTO SLIDER
========================================== */

const slider=document.querySelector(".slider");
if(slider){

let jalan=true;

setInterval(()=>{

if(!jalan) return;

slider.scrollBy({

left: slider.clientWidth * 0.9,

behavior:"smooth"

});

if(slider.scrollLeft+slider.clientWidth>=slider.scrollWidth-5){

slider.scrollTo({

left:0,

behavior:"smooth"

});

}

},3500);

slider.addEventListener("mouseenter",()=>{

jalan=false;

});

slider.addEventListener("mouseleave",()=>{

jalan=true;

});

}

/* ==========================================
   HOVER 3D
========================================== */

document.querySelectorAll(".student").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=(x-rect.width/2)/18;

const rotateX=-(y-rect.height/2)/18;

card.style.transform=

`perspective(900px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
scale(1.05)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="rotateX(0) rotateY(0) scale(1)";

});

});

/* ==========================================
   BACK TO TOP
========================================== */

const topBtn=document.createElement("button");

topBtn.innerHTML="⬆";

topBtn.id="topBtn";

document.body.appendChild(topBtn);

window.addEventListener("scroll",()=>{

if(window.scrollY>500){

topBtn.style.opacity="1";

topBtn.style.visibility="visible";

}else{

topBtn.style.opacity="0";

topBtn.style.visibility="hidden";

}

});

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};


/* ==========================================
   RIPPLE BUTTON
========================================== */

document.querySelectorAll(".btn").forEach(btn=>{

btn.addEventListener("click",(e)=>{

const ripple=document.createElement("span");

const rect=btn.getBoundingClientRect();

ripple.style.left=e.clientX-rect.left+"px";

ripple.style.top=e.clientY-rect.top+"px";

ripple.className="ripple";

btn.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},700);

});

});

/* ==========================================
   PRELOAD FOTO
========================================== */

siswa.forEach(item=>{

const img=new Image();

img.src=item.foto;

});

/* ==========================================
   CONSOLE
========================================== */

console.log("%cWebsite Perpisahan Premium",
"color:#E50914;font-size:22px;font-weight:bold;");

/* ==========================================
   VIDEO BACKGROUND PER SECTION
========================================== */

const bgVideo = document.getElementById("bg-video");

const videoMap = {
    beranda: "video/video1.mp4",
    struktur: "video/video2.mp4",
    prestasi: "video/video3.mp4",
    kenangan: "video/video4.mp4",
    anggota: "video/video5.mp4"
};

let currentVideo = "";

const videoObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const id = entry.target.id;
        const newVideo = videoMap[id];

        if (!newVideo || newVideo === currentVideo) return;

        currentVideo = newVideo;

        bgVideo.pause();

        bgVideo.src = newVideo;

        bgVideo.load();

        bgVideo.onloadeddata = () => {
            bgVideo.play().catch(() => {});
        };

    });

}, {
    threshold: 0.3
});

document.querySelectorAll("section").forEach(section => {
    videoObserver.observe(section);
});
/* ==========================================
   AUTO REPLAY VIDEO
========================================== */

bgVideo.addEventListener("ended", () => {
    bgVideo.currentTime = 0;
    bgVideo.play();
});

/* ==========================================
   MUSIC BUTTON
========================================== */

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const musicIcon = document.getElementById("musicIcon");

music.volume = 0.4;

musicBtn.addEventListener("click", () => {

    if (music.paused) {

        music.play().catch(err => console.error(err));

        musicBtn.classList.add("playing");
        musicIcon.innerHTML = "❚❚";

    } else {

        music.pause();

        musicBtn.classList.remove("playing");
        musicIcon.innerHTML = "▶";

    }

});
/* ===========================
   DRAG SLIDER DESKTOP
=========================== */

const sliderDrag = document.querySelector(".slider");

if (sliderDrag) {
    let isDown = false;
    let startX;
    let scrollLeft;

    sliderDrag.addEventListener("mousedown", (e) => {
        isDown = true;
        sliderDrag.classList.add("active");
        startX = e.pageX - sliderDrag.offsetLeft;
        scrollLeft = sliderDrag.scrollLeft;
    });

    sliderDrag.addEventListener("mouseleave", () => {
        isDown = false;
        sliderDrag.classList.remove("active");
    });

    sliderDrag.addEventListener("mouseup", () => {
        isDown = false;
        sliderDrag.classList.remove("active");
    });

    sliderDrag.addEventListener("mousemove", (e) => {
        if (!isDown) return;

        e.preventDefault();

        const x = e.pageX - sliderDrag.offsetLeft;
        const walk = (x - startX) * 2;
        sliderDrag.scrollLeft = scrollLeft - walk;
    });
}

/* ==========================================
   PAUSE MUSIC WHEN TAB IS HIDDEN
========================================== */

let wasPlaying = false;

document.addEventListener("visibilitychange", () => {

    if (document.hidden) {

        wasPlaying = !music.paused;

        if (wasPlaying) {
            music.pause();
        }

    } else {

        if (wasPlaying) {
            music.play().catch(() => {});
        }

    }

});