import { Component, OnInit } from '@angular/core';
import { MPatientsApiService } from '../../services/patients-api.service';
import { Location } from '@angular/common';
import { StorageService } from '../../../../core/services/storage/storage.service';
import { APP_ROLES } from '../../../../core/utils/app-roles';

@Component({
  selector: 'm-consultations-details',
  templateUrl: './consultations-details.component.html',
  styleUrl: './consultations-details.component.scss'
})
export class ConsultationsDetailsComponent implements OnInit {
  videos: any[] = [];
  screenShots: any[] = [];
  notes: any = [];
  sidebarVisible: boolean = false;
  coordinates: any = [];
  role!: string;
  assessment!: any;

  constructor(private _http: MPatientsApiService, private _location: Location,_store:StorageService) {
    this.role = APP_ROLES[_store.getRole()];
   }

  ngOnInit(): void {
    const {appointmentId, isInjuryReport, userId} = history.state;
    if(appointmentId){
      this._http.getConsultationDetail(appointmentId).subscribe({
        next: (res: any) => {
          const data = res.data.data;
          this.notes = data.notes;
          this.screenShots = data.screenshots;
          this.videos = data.video;
        }
      })
    }
    else if(isInjuryReport){
      this._http.getInjuryReport(userId).subscribe({
        next: (res: any)=>{
          const data = res.data;
          this.notes = data.notes;
          this.screenShots = data.screenshots;
          this.videos = data.video;
          this.assessment = data.assessment
        }
      }
      )
    }
    
  }

  onVideoClick(url: string) {
    window.open(url, '_blank');
  }

  onBack() {
    this._location.back();
  }

  onCoordinateClick(coordinates: string) {
    this.coordinates = JSON.parse(coordinates);
    this.sidebarVisible = true;
  }

  onHideSidebar() {
    this.sidebarVisible = false;
    this.coordinates = [];
  }
}
