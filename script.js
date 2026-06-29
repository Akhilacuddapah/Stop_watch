/*
ES6 syntax
*/
class Variables{
    constructor(){
        this.minutes=0;
        this.seconds=0;
        this.milliseconds=0;
        this.timer=null;
        this.min;
        this.sec;
        this.milli;
       
    }
}
const ref=new Variables();



// START
document.getElementById("start").addEventListener("click",() => {

    if(ref.timer){

        return;
    }

    // RUNWATCH

    ref.timer = setInterval(function(){
        
        ref.milliseconds++;

    // Milliseconds Logic

    if(ref.milliseconds === 100){

        ref.milliseconds = 0;

        ref.seconds++;
    }

    // Seconds Logic

    if(ref.seconds === 60){

        ref.seconds = 0;

        ref.minutes++;
    }

    ref.minutes < 10 ? ref.min = `0${ref.minutes}` : ref.min =ref.minutes;
    
    ref.seconds < 10 ? ref.sec = `0${ref.seconds}` : ref.sec =ref.seconds;
    
    ref.milliseconds < 10 ? ref.milli = `0${ref.milliseconds}` : ref.milli = ref.milliseconds;
    

    // Display Time

    document.getElementById("time").innerHTML = `${ref.min}:${ref.sec}:${ref.milli}`;

    // Rotate Hand

    let degree = (ref.seconds * 6) + (ref.milliseconds * 0.06);

    document.getElementById("hand").style.transform = "translateX(-50%) rotate(" + degree + "deg)";}, 10);

});

// STOP
document.getElementById("stop").addEventListener("click",() => {

    clearInterval(ref.timer);

    ref.timer = null;

});

// RESET
document.getElementById("reset").addEventListener("click",() => {

    clearInterval(ref.timer);

    ref.timer = null;

    ref.minutes = 0;
    ref.seconds = 0;
    ref.milliseconds = 0;

    document.getElementById("time").innerHTML = `00:00:00`;


    document.getElementById("hand").style.transform = "translateX(-50%) rotate(0deg)";
});

    
