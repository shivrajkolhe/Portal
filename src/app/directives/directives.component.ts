import { Component } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { DataServiceService } from '../reactive-form/data-service.service';
import { timeInterval } from 'rxjs';

@Component({
  selector: 'app-directives',
  templateUrl: './directives.component.html',
  styleUrls: ['./directives.component.css']
})
export class DirectivesComponent {

  regForm!: FormGroup

  public name: string = "Ram";
  public age: number = 18;
  public subjects: any = ["---select---", "Maths", "Hindi", "English", "Marathi", "Others"];
  public rank: any = "First"
  public cheese: any;
  dough: any;
  pizza: any;
  public timeLeft: any = 300;
  timer: any = null;
  isRunning: boolean = false;
  constructor(public fb: FormBuilder, public ser: DataServiceService) {
    this.promise();
    this.samplePromise();
    this.fly()
    this.getApi()
    // this.getDough();
    // this.getPizza();

    // this.getCheese().then((this.cheese)=>{

    // })
    this.getCheese().then((cheese) => {
      console.log("");
      return this.getDough

    });

  }
  getApi() {
    this.ser.getData23().subscribe({
      next: (res: any) => {
        console.log("RESPONSE IS", res)
      }
    })
  }


  ngOnInit() {
    this.regForm = this.fb.group({
      fname: ['']
    })
  }
  Register(formdata: FormGroup) {
    console.log(formdata.value)
  }

  getCheese() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        this.cheese = "@";
        console.log("Cheese is ready");
        resolve(this.cheese)
      }, 2000)
    })
  }

  getDough() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        this.dough = "dough" + this.cheese;
        console.log("dough is ready");
        resolve(this.dough)
      }, 2000)
    })
  }

  getPizza() {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        this.pizza = this.dough + this.cheese;
        console.log("Pizza is ready", this.pizza);
        resolve(this.pizza)
      }, 2000)
    })
  }

  // getCheesepizza(){
  //   this.getCheese().then((this.cheese) => {
  //     console.log("Cheese is ready");

  //   })
  // }
  promise() {
    const prom = new Promise(function (resolve, reject) {
      let onBoard = true;
      if (onBoard) {
        resolve("welcome to flight");
      } else {
        reject("Sory");
      }
    })

    prom.then((res: any) => {
      console.log(res);
    })
      .catch((err: any) => {
        console.log(err);

      })
  }

  samplePromise() {
    const sample = new Promise(function (resolve, reject) {
      let bool = true;
      if (bool) {
        resolve("solvedddd")
      } else {
        reject("rejected")
      }
    })
  }

  async fly() {
    try {
      const booking = await this.samplePromise();
      console.log(booking, "ASYNC");

    }
    catch (err) {
      console.log(err);

    }

  }

  shiv() {
    const shiv = new Promise(function (resolve, reject) {
      const bool = true;
      if (bool) {
        resolve("solved")
      } else {
        reject("Sry")
      }
    })
  }
  async shivraj() {
    try {
      const res = await this.shiv()
    } catch (err) {
      console.log(err)
    }

  }




  
  updateDisplay():string {
    let min = Math.floor(this.timeLeft / 60)
    let sec = this.timeLeft% 60;
    return `${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
  }
  statrTimer() {
    console.log("Timer Start")
    if (!this.isRunning){
      this.isRunning=true;
      this.timer = setInterval(() => {
        if (this.timeLeft > 0) {
          this.timeLeft--;
        } else {
          this.pauseTimer()
        }
      }, 1000)
    }
    
  }
  pauseTimer(){
    clearInterval(this.timer)
    this.isRunning=false;
  }
  resetTimer(){
    this.pauseTimer();
    this.timeLeft =300;
  }

}




