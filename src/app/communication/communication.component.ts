import { Component, ViewChild } from '@angular/core';
import { DirectivesComponent } from '../directives/directives.component';

@Component({
  selector: 'app-communication',
  templateUrl: './communication.component.html',
  styleUrls: ['./communication.component.css']
})
export class CommunicationComponent {
  public dataFromChild:any;

  fetchData(event:any){
    console.log(event)
    this.dataFromChild = event
  }
   @ViewChild(DirectivesComponent) outerChild:any;
   ngAfterViewInit(){
    console.log(this.outerChild);
    
   }
}
