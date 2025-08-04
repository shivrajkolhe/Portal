import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class DataServiceService {
  private message: any = new BehaviorSubject("Default-msg");
    currentMessage:any = this.message.asObservable();

    
  public baseUrl:any ="https://fakestoreapi.com/products";
  constructor(private http:HttpClient) { }
  getData(){
    return this.http.get(this.baseUrl)
  }

  getData23(){
    return this.http.get(this.baseUrl)
  }
  getData1(){
    return this.currentMessage
  }
  setData(dt:any){
    this.message.next(dt)
    console.log("new data is ",dt);
    
  }
}
