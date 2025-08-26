import { Component, OnInit } from '@angular/core';
import { AppointmentApiService } from '../../services/appointment-api/appointment-api.service';
import { Router } from '@angular/router';
import { CommonService } from '../../../../core/services/storage/common.service';

@Component({
  selector: 'm-available-doctors',
  templateUrl: './available-doctors.component.html',
  styleUrl: './available-doctors.component.scss',
})
export class MAvailableDoctors implements OnInit {
  configs: any[] = [];
  data: any[] = [];
  
  constructor(
    private _http: AppointmentApiService, 
    private router: Router,
    private _common:CommonService
  ) { }

  ngOnInit(): void {
    this.getAvailableDoctors();
  }

  //Get all available doctor list
  getAvailableDoctors() {
    this._http.getAvailableDoctors().subscribe((res: any) => {
      const response = res.data;
      const headerConfigs = response.configs;
      headerConfigs[headerConfigs.length - 1].actions.forEach((action: any) => {
        if (action.type == 'view') action.class = 'm-primary-color'
      });
      this.configs = headerConfigs;
      this.data = response.data.map((data: any) => {
        data.gender = this._common.fetchGender(data?.gender);
        return data;
      });
    });
  }

  //get doctor info 
  onClick(event: any) {
    const userId = event.rowData.userId;
    this.router.navigate(['main/appointments/doctorInfo'], {
      state: { userId: userId },
    });
  }
}
