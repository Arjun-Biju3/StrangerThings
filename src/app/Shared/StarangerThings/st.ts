import { Component, signal } from "@angular/core";
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from "@angular/forms";
import Swal from 'sweetalert2';

@Component({
    standalone:true,
    templateUrl:'./st.html',
    imports:[ReactiveFormsModule],
    styleUrl:'./st.css'
})
export class StrangerThings{
    count = signal(0)
    data1 = signal({name:"Henry Creel / 01 / Vecna",age:28,place:"Upside Down",friends:["mind-flayer","demogorgan","demodogs","demobats"],enemy:["Delightful Derik","Will","Max","Holly"]})
    
    time = signal(3000);
    run = signal(true);
    prediction = signal(false)
    randomNumber = signal(Math.floor(Math.random() * 20) + 1)
    attempts = signal(10);

    ticks = new Array(12);
    clockNumbers = new Array(12);


    

    constructor(){
        this.runTimer();
        console.log(this.randomNumber()); 
    }

    runTimer() {
    if (!this.run()) return;

    setTimeout(() => {
        this.automatic();
        this.runTimer(); // repeat
    }, this.time());
    }
    public increment(){
        this.count.update(c=>c+1)
        if(this.count() >100){
            this.count.set(0)
            this.run.set(false)
            this.randomNumber.set(Math.floor(Math.random() * 20) + 1)
        }
    }

    public decrement(){
        this.count.update(c=>c-1)
        if(this.count() < 0 ){
            this.count.set(0);
        }
    }

    public reset(){
    this.count.set(0);
    this.randomNumber.set(Math.floor(Math.random() * 20) + 1);
    console.log(this.randomNumber());
    this.attempts.set(10);
    this.prediction.set(false);
    this.run.set(true);
    this.form.reset();
    this.time.set(3000)
    this.runTimer();            
}


    public automatic(){
        if(this.run()){
            this.count.update(c=>c+1);
        }
        if(this.count() >= 100){
            this.run.set(false);
            this.showEndWorldAlert();
        }
    }

    public changeMode(){
        this.run.update(c => !c);
    }
    form = new FormGroup({
        number:new FormControl('',Validators.required)
    })

    public submit(){
        const enteredNumber = Number(this.form.value.number)
        if(this.attempts()>0){
            if(enteredNumber === this.randomNumber()){
            this.run.set(false)
            this.attempts.update(c=>c-1);
            this.prediction.set(true);
              this.showVictoryAlert(); 
            }
            else{
                this.attempts.update(c=>c-1);
                this.time.update(c => Math.max(c - 300, 100));
            }
        }

    }
    showEndWorldAlert() {
        Swal.fire({
        title: 'World is Going to End Soon!',
        //text: 'Vecna is destroying the world...',
        imageUrl: 'vecna.jpg',
        imageWidth: 200,
        confirmButtonText: 'Retry',
        background: '#000',
        color: '#ff4444',
        confirmButtonColor: '#8b0000',
        allowOutsideClick: false
    }).then(() => {
        this.reset();
    });
    }
    showVictoryAlert() {
    Swal.fire({
        title: '🎉 Congratulations! You Saved the World From Vecna',
        //text: 'Congratulations! You Saved the World From Vecna',
        imageUrl: 'derik.jpg',
        imageWidth: 200,
        confirmButtonText: 'Play Again',
        background: '#000',
        color: '#00ff99',
        confirmButtonColor: '#00aa66',
        allowOutsideClick: false
    }).then(() => {
        this.reset();
    });
    }
}