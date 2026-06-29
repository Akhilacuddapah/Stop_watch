function Variables(){
    this.minutes=0;
    this.seconds=0;
    this.milliseconds=0;
    this.timer=null;
    this.min=0;
    this.sec=0;
    this.milli=0;
    
}
const ref=new Variables();


 

document.getElementById("start").addEventListener("click",start);
document.getElementById("stop").addEventListener("click",stop);
document.getElementById("reset").addEventListener("click",reset);


// START
function start(){

    if(ref.timer){

        return;
    }

    ref.timer = setInterval(runWatch, 10);

}

// STOP


function stop(){

    clearInterval(ref.timer);

    ref.timer = null;

}

// RESET

function reset(){

    clearInterval(ref.timer);

    ref.timer = null;

    ref.minutes = 0;
    ref.seconds = 0;
    ref.milliseconds = 0;

    document.getElementById("time").innerHTML = "00:00:00";


    document.getElementById("hand").style.transform = "translateX(-50%) rotate(0deg)";
}

    

// MAIN FUNCTION

function runWatch(){

    ref.milliseconds++;

    // Milliseconds Logic

    if(ref.milliseconds == 100){

        ref.milliseconds = 0;

        ref.seconds++;
    }

    // Seconds Logic

    if(ref.seconds == 60){

        ref.seconds = 0;

        ref.minutes++;
    }

    if(ref.minutes < 10){

        ref.min = "0" + ref.minutes;

    }

    else{

        ref.min =ref.minutes;
    }


    if(ref.seconds < 10){
    
        ref.sec = "0" + ref.seconds;

    }

    else{

        ref.sec =ref.seconds;

    }
    
    
    if(ref.milliseconds < 10){

        ref.milli = "0" + ref.milliseconds;

    }

    else{

        ref.milli = ref.milliseconds;
    }
    

    // Display Time

    document.getElementById("time").innerHTML =ref.min + ":" + ref.sec + ":" + ref.milli;

    // Rotate Hand

    let degree = (ref.seconds * 6) + (ref.milliseconds * 0.06);

    document.getElementById("hand").style.transform = "translateX(-50%) rotate(" + degree + "deg)";
}
 