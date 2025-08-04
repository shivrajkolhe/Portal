import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {
  @Output() childEvents = new EventEmitter();
  @Input()
  pData:any="";
  name:any = "CHHAVA"
  @Input() childData:any='';

 
  sendData(){
    this.childEvents.emit(this.name)
  }

}
