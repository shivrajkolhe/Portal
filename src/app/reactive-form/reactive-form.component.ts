import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DataServiceService } from './data-service.service';

@Component({
  selector: 'app-reactive-form',
  templateUrl: './reactive-form.component.html',
  styleUrls: ['./reactive-form.component.css']
})
export class ReactiveFormComponent {
  public name: string = "Copon code Generation"
  public date = new Date();
  public jsonobj: any = {
    name: 'Kanha',
    age: 23,
    std: "10th"
  }
  public Rs: any = 200;
  public payment: any;
  regForm!: FormGroup;

  constructor(private __fb: FormBuilder, private apiData: DataServiceService) { }

  ngOnInit() {
    this.regForm = this.__fb.group({
      fname: ['', Validators.required]
    })
  }

  register(formData: FormGroup) {
    console.log("Data Submitted", formData.value)
    console.log("Validation is ", formData.valid)
  }
  getDataApi() {
    console.log("Clicked")
    this.apiData.getData().subscribe((data: any) => {
      // Sort the data based on the 'title' property
      const sortedData = data.sort((a: any, b: any) => a.title.localeCompare(b.title));

      // Store only 'id' and 'title' in a new array

      console.log("sorted data is here", sortedData);
    });

  }
}
