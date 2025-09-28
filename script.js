let time = document.querySelector('.time');
let stopBtn = document.querySelector('#stopBtn');
let startBtn = document.querySelector('#startBtn');
let resetBtn = document.querySelector('#resetBtn');

let msec = 00;
let secs = 00;
let mins = 00;
let timerId = null;

startBtn.addEventListener('click',()=>{
    if(timerId !== null){
        clearInterval(timerId);
    }
    timerId = setInterval(start, 10);
});

stopBtn.addEventListener('click',()=>{
    clearInterval(timerId);
});

resetBtn.addEventListener('click',()=>{
    clearInterval(timerId);
    time.innerHTML = `00 : 00 : 00`;
});



function start(){
    msec++;
    if(msec == 100){
        msec = 0;
        secs++;
        if(secs == 60){
            secs = 0;
            mins++;
        }
    }
    let displayMsec = msec < 10? `0${msec}`:msec;
      let displaySecs = secs < 10? `0${secs}`:secs;
    let displayMins = mins <10? `0${mins}`:mins;

    time.innerHTML= `${displayMins} : ${displaySecs} : ${displayMsec}`;
}
