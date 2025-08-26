import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccordionModule } from 'primeng/accordion';
import { BadgeModule } from 'primeng/badge';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { CarouselModule } from 'primeng/carousel';
import { CheckboxModule } from 'primeng/checkbox';
import { ColorPickerModule } from 'primeng/colorpicker';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { DataViewModule } from 'primeng/dataview';
import { DialogModule } from 'primeng/dialog';
import { DropdownModule } from 'primeng/dropdown';
import { DynamicDialogModule } from 'primeng/dynamicdialog';
import { FileUploadModule } from 'primeng/fileupload';
import { FloatLabelModule } from 'primeng/floatlabel';
import { GalleriaModule } from 'primeng/galleria';
import { ImageModule } from 'primeng/image';
import { InputMaskModule } from 'primeng/inputmask';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputSwitchModule } from 'primeng/inputswitch';
import { InputTextModule } from 'primeng/inputtext';
import { MenuModule } from 'primeng/menu';
import { MenubarModule } from 'primeng/menubar';
import { MessageModule } from 'primeng/message';
import { MultiSelectModule } from 'primeng/multiselect';
import { OverlayPanelModule } from 'primeng/overlaypanel';
import { PasswordModule } from 'primeng/password';
import { ProgressBarModule } from 'primeng/progressbar';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { RadioButtonModule } from 'primeng/radiobutton';
import { SelectButtonModule } from 'primeng/selectbutton';
import { SidebarModule } from 'primeng/sidebar';
import { TableModule } from 'primeng/table';
import { TabMenuModule } from 'primeng/tabmenu';
import { TimelineModule } from 'primeng/timeline';
import { ToastModule } from 'primeng/toast';
import { MessagesModule } from 'primeng/messages';
import { InputOtpModule } from 'primeng/inputotp';
import { ChartModule } from 'primeng/chart';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { TabViewModule } from 'primeng/tabview';
import { AutoFocusModule } from 'primeng/autofocus';
import { InputGroupModule } from 'primeng/inputgroup';
import { AvatarModule } from 'primeng/avatar';
import { NgxStarsModule } from 'ngx-stars';
import { DividerModule } from 'primeng/divider';

const modules = [
  CommonModule,
  ImageModule,
  DropdownModule,
  FormsModule,
  InputTextModule,
  PasswordModule,
  ButtonModule,
  CheckboxModule,
  CarouselModule,
  InputNumberModule,
  ToastModule,
  GalleriaModule,
  ProgressSpinnerModule,
  MenuModule,
  MenubarModule,
  ProgressBarModule,
  FileUploadModule,
  TabMenuModule,
  DialogModule,
  TableModule,
  DynamicDialogModule,
  ColorPickerModule,
  InputSwitchModule,
  BreadcrumbModule,
  SelectButtonModule,
  CalendarModule,
  AccordionModule,
  TimelineModule,
  ConfirmDialogModule,
  DataViewModule,
  MessageModule,
  MultiSelectModule,
  SidebarModule,
  FloatLabelModule,
  BadgeModule,
  InputMaskModule,
  RadioButtonModule,
  OverlayPanelModule,
  PasswordModule,
  MessagesModule,
  InputOtpModule,
  ChartModule,
  InputTextareaModule,
  RadioButtonModule,
  TabViewModule,
  FormsModule,
  AutoFocusModule,
  ChartModule,
  InputGroupModule,
  BadgeModule,
  AvatarModule,
  NgxStarsModule,
  DividerModule
];

@NgModule({
  declarations: [],
  imports: modules,
  exports: modules,
  providers: [],
})
export class UIModule { }
