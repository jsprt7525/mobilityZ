import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'm-auth-header',
  templateUrl: './auth-header.component.html',
  styleUrl: './auth-header.component.scss'
})
export class MAuthHeaderComponent implements OnInit {
  items: MenuItem[] | undefined;
  environment:any = environment; 
  ngOnInit(): void {
    this.items = [
      {
        label: 'Employers',
        routerLink: ['employer']
      },
      {
        label: 'Providers',
        routerLink: ['providers']
      },
      {
        label: 'Login',
        routerLink: ['login']
      },
    ];
    if(this.environment?.isAdminEnv) this.items.splice(0,2);
  }
}
