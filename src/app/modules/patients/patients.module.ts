import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from "../../shared/shared.module";
import { MPatientDocumentsComponent } from './components/patient-documents/patient-documents.component';
import { PatientsDetailComponent } from './components/patients-detail/patients-detail.component';
import { PatientsListComponent } from './components/patients-list/patients-list.component';
import { PatientsWrapperComponent } from './components/patients-wrapper/patients-wrapper.component';
import { PatientsRoutingModule } from './patients-routing.module';
import { ConsultationsDetailsComponent } from './components/consultations-details/consultations-details.component';



@NgModule({
    declarations: [
        PatientsWrapperComponent,
        PatientsListComponent,
        PatientsDetailComponent,
        MPatientDocumentsComponent,
        ConsultationsDetailsComponent
    ],
    imports: [
        CommonModule,
        SharedModule,
        PatientsRoutingModule
    ]
})
export class PatientsModule { }
