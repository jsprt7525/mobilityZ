import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { FullCalendarModule } from '@fullcalendar/angular';
import { MEditProfileComponent } from '../modules/profile/components/edit-profile/edit-profile.component';
import { MAuthFooterComponent } from './components/auth-footer/auth-footer.component';
import { MAuthHeaderComponent } from './components/auth-header/auth-header.component';
import { MAutoCompleteComponent } from './components/auto-complete/auto-complete.component';
import { MCalendarComponent } from './components/calender/calender.component';
import { MCallAcceptRejectModalComponent } from './components/video-calling/call-accept-reject-modal/call-accept-reject-modal.component';
import { MCallRatingComponent } from './components/video-calling/call-rating/call-rating.component';
import { MCallingModalComponent } from './components/video-calling/calling-modal/calling-modal.component';
import { MChangePasswordComponent } from './components/change-password/change-password.component';
import { ChatContainerComponent } from './components/chat-container/chat-container.component';
import { ChatComponent } from './components/chat/chat.component';
import { MUserDetailsComponent } from './components/common-profile-details/user-details.component';
import { MDropdownComponent } from './components/dropdown/dropdown.component';
import { MFileUploadComponent } from './components/file-upload/file-upload.component';
import { MFullCalenderComponent } from './components/full-calendar/full-calendar.component';
import { MInputDialog } from './components/input-dialog/input-dialog.component';
import { MInputNumberComponent } from './components/input-number/input-number.component';
import { MInputPasswordComponent } from './components/input-password/input-password.component';
import { MInputRadioComponent } from './components/input-radio/input-radio.component';
import { MInputTextAreaComponent } from './components/input-text-area/input-text-area.component';
import { MInputTextComponent } from './components/input-text/input-text.component';
import { MOtpComponent } from './components/otp/otp.component';
import { MPainPointsComponent } from './components/pain-points/pain-points.component';
import { MPsidebarComponent } from './components/psidebar/psidebar.component';
import { MQuestionnaireSidebarComponent } from './components/questionnaire-sidebar/questionnaire-sidebar.component';
import { MSelectComponent } from './components/select/select.component';
import { SpinnerComponent } from './components/spinner/spinner.component';
import { MTableComponent } from './components/table/table.component';
import { UploaderComponent } from './components/uploader/uploader.component';
import { MVerifyOtpComponent } from './components/verify-otp/verify-otp.component';
import { DynamicFieldDirective } from './directives/dynamic-field.directive';
import { UIModule } from './ui-module/ui.module';
import { MChartComponent } from './components/chart/chart.component';
import { MNotesComponent } from './components/video-calling/notes/notes.component';
import { FeedbackFormComponent } from './components/video-calling/feedback-form/feedback-form.component';
import { ReviewComponent } from './components/review/review.component';
let components = [
  SpinnerComponent,
  UploaderComponent,
  MTableComponent,
  MAuthHeaderComponent,
  MAuthFooterComponent,
  DynamicFieldDirective,
  MInputTextComponent,
  MInputPasswordComponent,
  MInputNumberComponent,
  MAutoCompleteComponent,
  MDropdownComponent,
  MOtpComponent,
  MPainPointsComponent,
  MVerifyOtpComponent,
  MChangePasswordComponent,
  MInputRadioComponent,
  MFullCalenderComponent,
  MCalendarComponent,
  MSelectComponent,
  MPsidebarComponent,
  MFileUploadComponent,
  MInputDialog,
  MEditProfileComponent,
  MUserDetailsComponent,
  MInputTextAreaComponent,
  MQuestionnaireSidebarComponent,
  ChatContainerComponent,
  ChatComponent,
  MCallingModalComponent,
  MCallAcceptRejectModalComponent,
  MChartComponent,
  MCallRatingComponent,
  MNotesComponent,
  MChartComponent,
  FeedbackFormComponent,
  ReviewComponent
];

let modules: any = [
  CommonModule,
  UIModule,
  FormsModule,
  ReactiveFormsModule,
  RouterModule,
  HttpClientModule,
  FullCalendarModule
];

@NgModule({
  declarations: components,
  imports: modules,
  exports: [components.concat(modules)],
})
export class SharedModule {}
