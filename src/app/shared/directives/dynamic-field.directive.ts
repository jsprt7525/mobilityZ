import {
  Directive,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  Type,
  ViewContainerRef,
} from '@angular/core';
import { FormGroup } from '@angular/forms';
import { MInputTextComponent } from '../components/input-text/input-text.component';
import { MInputPasswordComponent } from '../components/input-password/input-password.component';
import { MInputNumberComponent } from '../components/input-number/input-number.component';
import { MDropdownComponent } from '../components/dropdown/dropdown.component';
import { MInputRadioComponent } from '../components/input-radio/input-radio.component';
import { MCalendarComponent } from '../components/calender/calender.component';
import { MSelectComponent } from '../components/select/select.component';
import { MInputTextAreaComponent } from '../components/input-text-area/input-text-area.component';

interface DynamicFieldType {
  group: FormGroup;
  config: any;
  change: any;
}

const DYNAMIC_FIELDS: { [type: string]: Type<DynamicFieldType> } = {
  text: MInputTextComponent,
  password: MInputPasswordComponent,
  number: MInputNumberComponent,
  mask: MInputNumberComponent,
  dropdown: MDropdownComponent,
  radio: MInputRadioComponent,
  calendar: MCalendarComponent,
  select: MSelectComponent,
  textarea:MInputTextAreaComponent
};

@Directive({
  selector: '[mDynamicField]',
})
export class DynamicFieldDirective implements OnChanges {
  @Input() group!: FormGroup;
  @Input() config!: any;
  @Output() onChange = new EventEmitter();

  component!: any;

  constructor(private _componentCreator: ViewContainerRef) {}

  ngOnChanges(): void {
    if (this.component) {
      this.initializeComponent();
      return;
    }
    this.createComponent();
  }

  //create Component
  createComponent(): void {
    this.component = this._componentCreator.createComponent(
      DYNAMIC_FIELDS[this.config.type]
    );
    this.initializeComponent();
  }

  //create formgroup and form control
  initializeComponent() {
    this.component.instance.group = this.group;
    this.component.instance.config = this.config;
    this.component.instance.change.subscribe((event: any) => {
      this.onChange.emit(event);
    });
  }
}
