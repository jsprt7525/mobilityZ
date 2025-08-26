import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MAssessmentComponent } from './components/assessment/assessment.component';
import { MProfileDetailComponent } from './components/profile-detail/profile-detail.component';
import { MQuestionnaireComponent } from './components/questionnaire/questionnaire.component';

const routes: Routes = [
  { path: '', component: MProfileDetailComponent },
  { path: 'questionnaire', component: MQuestionnaireComponent },
  { path: 'assessment', component: MAssessmentComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProfileRoutingModule { }
