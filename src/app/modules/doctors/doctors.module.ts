import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from "../../shared/shared.module";
import { DoctorsListComponent } from './components/doctors-list/doctors-list.component';
import { DoctorsWrapperComponent } from './components/doctors-wrapper/doctors-wrapper.component';
import { DoctorsRoutingModule } from './doctors-routing.module';
import { DoctorsDetailComponent } from './components/doctors-detail/doctors-detail.component';



@NgModule({
    declarations: [
        DoctorsWrapperComponent,
        DoctorsListComponent,
        DoctorsDetailComponent,
    ],
    imports: [
        CommonModule,
        DoctorsRoutingModule,
        SharedModule
    ]
})
export class DoctorsModule { }
