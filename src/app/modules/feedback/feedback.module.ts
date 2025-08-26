import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from '../../shared/shared.module';
import { MFeedbackDashboardComponent } from './components/feedback-dashboard/feedback-dashboard.component';
import { MFeedbackFormComponent } from './components/feedback-form/feedback-form.component';
import { MFeedbackWrapperComponent } from './components/feedback-wrapper/feedback-wrapper.component';
import { FeedbackRoutingModule } from './feedback-routing.module';




@NgModule({
  declarations: [
    MFeedbackWrapperComponent,
    MFeedbackFormComponent,
    MFeedbackDashboardComponent
  ],
  imports: [
    CommonModule,
    FeedbackRoutingModule,
    SharedModule
  ]
})
export class FeedbackModule { }
