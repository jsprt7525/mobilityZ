import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { DialogService } from 'primeng/dynamicdialog';
import { SharedModule } from '../../shared/shared.module';
import { MAssessmentComponent } from './components/assessment/assessment.component';
import { MDisclaimerComponent } from './components/disclaimer/disclaimer.component';
import { MEditProfileComponent } from './components/edit-profile/edit-profile.component';
import { MProfileDetailComponent } from './components/profile-detail/profile-detail.component';
import { MProfileWrapperComponent } from './components/profile-wrapper/profile-wrapper.component';
import { MQuestionnaireComponent } from './components/questionnaire/questionnaire.component';
import { ProfileRoutingModule } from './profile-routing.module';
import { MConsentFormComponent } from './components/consent-form/consent-form.component';
import { PhonePipe } from "../../core/pipes/phone.pipe";
import { CoreModule } from "../../core/core.module";

@NgModule({
    declarations: [
        MProfileWrapperComponent,
        MDisclaimerComponent,
        MQuestionnaireComponent,
        MProfileDetailComponent,
        MAssessmentComponent,
        // MEditProfileComponent,
        MConsentFormComponent
    ],
    imports: [
        CommonModule,
        ProfileRoutingModule,
        SharedModule,
        PhonePipe,
        CoreModule
    ]
})
export class ProfileModule { }
