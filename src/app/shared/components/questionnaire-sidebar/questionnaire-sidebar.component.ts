import { Component, EventEmitter, Input, Output } from '@angular/core';
import html2canvas from 'html2canvas';
import jspdf from 'jspdf';
import moment from 'moment';

@Component({
  selector: 'm-questionnaire-sidebar',
  templateUrl: './questionnaire-sidebar.component.html',
  styleUrl: './questionnaire-sidebar.component.scss'
})
export class MQuestionnaireSidebarComponent {
  @Input() assessments!: any;
  @Input() screenType!: any;
  @Input() notes!:any
  @Input() sidebarVisible: boolean = false;
  @Output() onHide = new EventEmitter();
  assessmentInfo: any;
  questions: any;

  ngOnInit(): void {
    this.questions = this.assessments?.data;
    const assessmentInfo = [{ ...this.assessments?.assessment }];
    assessmentInfo.forEach((assessment: any) => {
      if(assessment.pain_area){
        assessment.pain_area = JSON.parse(assessment?.pain_area);
        assessment.when_hurt = moment(assessment.when_hurt).format('MM-DD-YYYY');
      }
    });
    this.assessmentInfo = assessmentInfo;
  }

  onHideSidebar() {
    this.onHide.emit(false);
  }

  convertToPdf() {
    var data: any = document.getElementById('contentToConvert');
    const margin = 10;
    const pdfWidth = 150 - 2 * margin;
    const pdfHeight = 297;
  
    html2canvas(data, { scale: 2 }).then(canvas => {
      const imgWidth = pdfWidth;
      const imgHeight = canvas.height * imgWidth / canvas.width;
      let heightLeft = imgHeight;
      const doc = new jspdf('p', 'mm', 'a4');
      let position = margin;
  
      doc.addImage(canvas, 'PNG', margin, position, imgWidth, imgHeight);
      heightLeft -= pdfHeight;
  
      while (heightLeft > 0) {
        position = heightLeft - imgHeight + margin;
        doc.addPage();
        doc.addImage(canvas, 'PNG', margin, position, imgWidth, imgHeight);
        heightLeft -= pdfHeight;
      }
      doc.save('assessment.pdf');
    });
  }
  
}
