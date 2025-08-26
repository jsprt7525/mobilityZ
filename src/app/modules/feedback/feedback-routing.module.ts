import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MFeedbackDashboardComponent } from './components/feedback-dashboard/feedback-dashboard.component';
import { MFeedbackWrapperComponent } from './components/feedback-wrapper/feedback-wrapper.component';

const routes: Routes = [
  {
    path: '',
    component: MFeedbackWrapperComponent,
    children: [
      { path: '', component:  MFeedbackDashboardComponent}
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class FeedbackRoutingModule {}
