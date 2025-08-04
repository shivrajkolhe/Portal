import { Component } from '@angular/core';
import { DataServiceService } from 'src/app/reactive-form/data-service.service';

@Component({
  selector: 'app-comp-b',
  templateUrl: './comp-b.component.html',
  styleUrls: ['./comp-b.component.css']
})
export class CompBComponent {
  public da: any;
  constructor(public ser: DataServiceService) {
    this.dataRecived()
  }
  dataRecived() {
    this.ser.getData1().subscribe({
      next: (res: any) => {
        console.log(res);
        this.da = res
      },
      error:(err:any)=>{
        console.log(err)
      }
    })
  }
}
