import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { SharedModule } from "../../shared/shared.module";
import { SupportDashboardComponent } from './components/support-dashboard/support-dashboard.component';
import { MSupportFormComponent } from './components/support-form/support-form.component';
import { SupportListComponent } from './components/support-list/support-list.component';
import { SupportWrapperComponent } from './components/support-wrapper/support-wrapper.component';
import { SupportRoutingModule } from './support-routing-module';



@NgModule({
    declarations: [
        MSupportFormComponent,
        SupportWrapperComponent,
        SupportDashboardComponent,
        SupportListComponent
    ],
    imports: [
        SupportRoutingModule,
        CommonModule,
        SharedModule
    ]
})
export class SupportModule { }
