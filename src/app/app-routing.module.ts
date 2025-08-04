import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DataBindingComponent } from './data-binding/data-binding.component';
import { DirectivesComponent } from './directives/directives.component';
import { ReactiveFormComponent } from './reactive-form/reactive-form.component';
import { AuthguardGuard } from './authguard.guard';
import { CommunicationComponent } from './communication/communication.component';
import { PracticeComponent } from './practice/practice.component';

const routes: Routes = [
  {path:"DataBinding", component:DataBindingComponent},
  {path:"directives",component:DirectivesComponent, canActivate:[AuthguardGuard]},
  {path:"Reactive", component:ReactiveFormComponent},
  {path:"communication", component:CommunicationComponent},
  {path:"practice", component:PracticeComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { 

}
