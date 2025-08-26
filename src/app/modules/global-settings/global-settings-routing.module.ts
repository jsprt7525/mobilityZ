import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MGlobalSettingsWrapperComponent } from './components/global-settings-wrapper/global-settings-wrapper.component';
import { MGlobalSettingsComponent } from './components/global-settings/global-settings.component';

const routes: Routes = [
  {
    path: '',
    component: MGlobalSettingsWrapperComponent,
    children: [
      { path: '', component: MGlobalSettingsComponent }
    ],
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GlobalSettingsRoutingModule { }
