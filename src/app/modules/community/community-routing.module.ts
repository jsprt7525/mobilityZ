import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MCommunityWrapperComponent } from './community-wrapper/community-wrapper.component';

const routes: Routes = [
  {path:'',component: MCommunityWrapperComponent}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CommunityRoutingModule { }
