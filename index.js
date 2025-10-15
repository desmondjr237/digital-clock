const startbtn = document.getElementById("start");
const stopbtn = document.getElementById("stop");
const time = document.getElementById("clock");
let interval;
startbtn.addEventListener("click",()=>{
     interval = setInterval(()=>{
        let date = new Date();
        let hour = date.getHours();
        let minute = date.getMinutes();
        let seconds = date.getSeconds();
        if(hour < 10){
        hour = "0" + hour;
        }
         if(minute < 10){
        minute = "0" + minute;
        }
         if(seconds < 10){
        seconds = "0" + seconds;
        }
        time.textContent = `${hour}:${minute}:${seconds}`;
    },1000)
})
stopbtn.addEventListener("click",()=>{
    clearInterval(interval);
})