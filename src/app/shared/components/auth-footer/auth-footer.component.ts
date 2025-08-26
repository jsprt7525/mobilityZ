import { Component } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { CONSTANTS } from '../../../core/utils/app-constants';

@Component({
  selector: 'm-auth-footer',
  templateUrl: './auth-footer.component.html',
  styleUrl: './auth-footer.component.scss'
})
export class MAuthFooterComponent {

  navigateAdmin () {
    let navigationUrl: string = '';
    switch (environment.envType) {
      case 'development':
        navigationUrl = CONSTANTS.development
        break;
      case 'staging':
        navigationUrl = CONSTANTS.adminStaging;
        break;
      case 'production':
        navigationUrl = CONSTANTS.adminProduction;
        break;
    }
    window.open(navigationUrl, '_blank');
  }
}
