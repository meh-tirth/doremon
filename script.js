const starsContainer=document.getElementById("stars-container")

for(let i=0;i<100;i++){

const star=document.createElement("div")

star.style.position="absolute"

star.style.width=Math.random()*3+"px"

star.style.height=star.style.width

star.style.background="white"

star.style.borderRadius="50%"

star.style.top=Math.random()*100+"%"

star.style.left=Math.random()*100+"%"

starsContainer.appendChild(star)

}

const startBtn=document.getElementById("start-btn")

const screens=document.querySelectorAll(".screen")

startBtn.onclick=function(){

screens[0].classList.remove("active")

screens[1].classList.add("active")

}

const slides=document.querySelectorAll(".slide")

let slideIndex=0

function showSlides(){

slides.forEach(s=>s.classList.remove("active"))

slideIndex++

if(slideIndex>slides.length){slideIndex=1}

slides[slideIndex-1].classList.add("active")

setTimeout(showSlides,3000)

}

showSlides()

const surpriseBtn=document.getElementById("surprise-btn")

const popup=document.getElementById("popup")

const closePopup=document.getElementById("close-popup")

surpriseBtn.onclick=function(){

popup.classList.remove("hidden")

}

closePopup.onclick=function(){

popup.classList.add("hidden")

}

const musicBtn=document.getElementById("music-btn")

const music=document.getElementById("bg-music")

let playing=false

musicBtn.onclick=function(){

if(playing){

music.pause()

musicBtn.innerText="🎵"

}else{

music.play()

musicBtn.innerText="⏸️"

}

playing=!playing

}