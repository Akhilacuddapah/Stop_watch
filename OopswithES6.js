class Stopwatch {

    constructor() {

        this.minutes = 0;
        this.seconds = 0;
        this.milliseconds = 0;
        this.timer = null;
    }

    start() {

        if(this.timer){
            return;
        }

        this.timer = setInterval(() => this.run(),10);
    }

    stop() {

        clearInterval(this.timer);

        this.timer = null;
    }

    reset() {

        clearInterval(this.timer);

        this.timer = null;

        this.minutes = 0;
        this.seconds = 0;
        this.milliseconds = 0;

        document.getElementById("time").innerHTML = "00:00:00";

        document.getElementById("hand").style.transform = "translateX(-50%) rotate(0deg)";
    }

    run() {

        this.milliseconds++;

        if(this.milliseconds === 100){

            this.milliseconds = 0;
            this.seconds++;
        }

        if(this.seconds === 60){

            this.seconds = 0;
            this.minutes++;
        }

        const min = this.minutes < 10 ? `0${this.minutes}` : this.minutes;

        const sec = this.seconds < 10 ? `0${this.seconds}` : this.seconds;

        const milli = this.milliseconds < 10 ? `0${this.milliseconds}` : this.milliseconds;

        document.getElementById("time").innerHTML = `${min}:${sec}:${milli}`;

        const degree = (this.seconds * 6) + (this.milliseconds * 0.06);

        document.getElementById("hand").style.transform = `translateX(-50%) rotate(${degree}deg)`;
    }
}

const watch = new Stopwatch();

document.getElementById("start").addEventListener("click",watch.start.bind(watch));

document.getElementById("stop").addEventListener("click",watch.stop.bind(watch));

document.getElementById("reset").addEventListener("click",watch.reset.bind(watch));