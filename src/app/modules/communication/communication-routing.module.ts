import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MCommunicationWrapperComponent } from './communication-wrapper/communication-wrapper.component';

const routes: Routes = [
  {path:'',component: MCommunicationWrapperComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CommunicationRoutingModule { }
