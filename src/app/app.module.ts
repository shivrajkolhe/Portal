import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DataBindingComponent } from './data-binding/data-binding.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { DirectivesComponent } from './directives/directives.component';
import { ReactiveFormComponent } from './reactive-form/reactive-form.component';
import { CurrencyPipePipe } from './reactive-form/currency-pipe.pipe';
import { HttpClientModule } from '@angular/common/http';
import { CommunicationComponent } from './communication/communication.component';
import { ChildComponent } from './communication/child/child.component';
import { CompAComponent } from './communication/comp-a/comp-a.component';
import { CompBComponent } from './communication/comp-b/comp-b.component';
import { PracticeComponent } from './practice/practice.component';
import { CurrencypracticePipe } from './practice/currencypractice.pipe';

@NgModule({
  declarations: [
    AppComponent,
    DataBindingComponent,
    DirectivesComponent,
    ReactiveFormComponent,
    CurrencyPipePipe,
    CommunicationComponent,
    ChildComponent,
    CompAComponent,
    CompBComponent,
    PracticeComponent,
    CurrencypracticePipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
