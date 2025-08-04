import { Component } from '@angular/core';
import { DataServiceService } from 'src/app/reactive-form/data-service.service';

@Component({
  selector: 'app-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.css']
})
export class CompAComponent {
  public DataA:any ="I am data of Component A"
  constructor(public ser:DataServiceService){

  }
  onClickData(){
    console.log("Clicked");
    this.ser.setData(this.DataA);
  }
}
