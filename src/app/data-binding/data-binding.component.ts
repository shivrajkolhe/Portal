import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  templateUrl: './data-binding.component.html',
  styleUrls: ['./data-binding.component.css']
})
export class DataBindingComponent {
  public a = "Welcome to cp";
  public link1 = "https://www.youtube.com"
  public fname = "Aman"
  public lname = "checkbox"
  public domdata: any;
  public add: any;

   usfrom!:FormGroup;
  constructor(private _FB:FormBuilder){
  //   this.domdata = document.getElementById("dom")
  //   console.log(this.domdata.innerText);
  }
  ngOnInit(){
    this.usfrom=this._FB.group({
      usernames:[' ']
    })
  }
  onSubmitUs(form:any){
    console.log(form.value)
  }
  onSubmit() {
    console.log("Data Submitted")
    this.domdata = document.getElementById("dom")
    console.log(this.domdata.innerText);
  }
  onAlert() {
    alert("This is not safe")
  }
  onConfirm() {
    confirm("Are you sure, do you want to exit")
  }
  onPromta() {
    var a1 = prompt("Enter a value A:")
    var b = prompt("Enter a value B")
    this.add = Number(a1)+Number(b)
  }
}
