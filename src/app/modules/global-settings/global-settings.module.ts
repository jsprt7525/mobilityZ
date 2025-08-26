import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { MGlobalSettingsWrapperComponent } from './components/global-settings-wrapper/global-settings-wrapper.component';
import { MGlobalSettingsComponent } from './components/global-settings/global-settings.component';
import { GlobalSettingsRoutingModule } from './global-settings-routing.module';
import { SharedModule } from '../../shared/shared.module';
import { MUpdateConsentPdfComponent } from './components/update-consent-pdf/update-consent-pdf.component';


@NgModule({
  declarations: [
    MGlobalSettingsWrapperComponent,
    MGlobalSettingsComponent,
    MUpdateConsentPdfComponent
  ],
  imports: [
    CommonModule,
    GlobalSettingsRoutingModule,
    SharedModule,
  ]
})
export class GlobalSettingsModule { }
