import { Component, OnInit } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';
import { APP_ROLES } from '../../../core/utils/app-roles';
import { StorageService } from '../../../core/services/storage/storage.service';

@Component({
  selector: 'm-input-dialog',
  templateUrl: './input-dialog.component.html',
  styleUrl: './input-dialog.component.scss'
})
export class MInputDialog implements OnInit {
  value: string = '';
  slotAvailable: boolean = false;
  isCheckBox!: boolean;
  role = APP_ROLES[this._store.getRole()]

  constructor(private dialog: DynamicDialogRef, private _data: DynamicDialogConfig, private _store: StorageService) { }
  ngOnInit(): void {
    this.isCheckBox = this._data.data.isCheckBox
  }
  submit() {
    this.dialog.close({ note: this.value, slot_available: this.slotAvailable });
  }

}
