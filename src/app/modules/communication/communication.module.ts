import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CommunicationRoutingModule } from './communication-routing.module';
import { MCommunicationWrapperComponent } from './communication-wrapper/communication-wrapper.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [
    MCommunicationWrapperComponent
  ],
  imports: [
    CommonModule,
    CommunicationRoutingModule,
    SharedModule
  ]
})
export class CommunicationModule { }
