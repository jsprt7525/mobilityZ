import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CommunityRoutingModule } from './community-routing.module';
import { MCommunityWrapperComponent } from './community-wrapper/community-wrapper.component';
import { SharedModule } from '../../shared/shared.module';


@NgModule({
  declarations: [
    MCommunityWrapperComponent
  ],
  imports: [
    CommonModule,
    CommunityRoutingModule,
    SharedModule
  ]
})
export class CommunityModule { }
