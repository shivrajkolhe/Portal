import { Component } from '@angular/core';

@Component({
  selector: 'app-practice',
  templateUrl: './practice.component.html',
  styleUrls: ['./practice.component.css']
})
export class PracticeComponent {
public a = "JLA CG Pro";
public link = "https://youtube.com";
public fname:any;
public age:any =20;
public data:any = ['a','b','c','d'];
public country:any = "INDIA";
public date = new Date()
}
