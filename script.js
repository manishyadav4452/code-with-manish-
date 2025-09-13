let btn = document.querySelector("#btn")
let content = document.querySelector("#content")

function speak(text){
    let text_speak = new SpeechSynthesisUtterance(text)
    text_speak.rate=1
    text_speak.pitch = 1
    text_speak.volume = 1
    text_speak.lang= "hi-GB"
    window.speechSynthesis.speak(text_speak)
}

function wishMe(){
    let day = new Date()
    let hours = day.getHours()
    if(hours>= 0 && hours<12){
        speak("good morning manish bhai")
    }
    else if (hours>=12 && hours<16){
        speak("good afternoon manish bhai")
    }
    else {
        speak("good evening manish bhai ")
    }
}
 window.addEventListener('load', ()=>{
    wishMe()
})
let speechRecoginition = window.SpeechRecognition || window.webkitSpeechRecognition 
let recoginition = new speechRecoginition()
recoginition.onresult=(event)=>{
    let currentIndex = event.resultIndex
    let transcript = event.results[currentIndex][0].transcript
    content.innerText = transcript
    takeCommand(transcript)
}
btn.addEventListener("click",()=>{
    recoginition.start()
}) 
function takeCommand(message){
    if(message.includes("Sujit")){
        speak("chacha hai hamare ")
    }
}