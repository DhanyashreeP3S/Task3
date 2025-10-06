import { ButtonModule } from 'primeng/button';
import { Component, inject, OnInit } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ToggleButtonModule } from 'primeng/togglebutton';

import { MessageService } from 'primeng/api';
import { MessageModule } from 'primeng/message';
import { ToastModule } from 'primeng/toast';
import { FloatLabel } from 'primeng/floatlabel';
import { MultiSelectModule } from 'primeng/multiselect';
import { PasswordModule } from 'primeng/password';
import { DividerModule } from 'primeng/divider';
import { AutoFocus } from 'primeng/autofocus';
import { DatePicker } from 'primeng/datepicker';
import { RadioButton } from 'primeng/radiobutton';
import { TextareaModule } from 'primeng/textarea';
import { Checkbox } from 'primeng/checkbox';

interface City {
  name: string;
  code: string;
}

@Component({
  selector: 'app-form',
  imports: [
    FloatLabel,TextareaModule,DatePicker,AutoFocus,RadioButton,
    PasswordModule,
    DividerModule,
    MultiSelectModule,ToggleButtonModule,
    FormsModule,
    ToastModule,
    InputTextModule,
    ButtonModule,
    MessageModule,
    ReactiveFormsModule,
  ],
  templateUrl: './form.html',
  styleUrl: './form.css',
  providers: [MessageService],
})
export class Form implements OnInit {
  //checked: boolean = false;
  messageService = inject(MessageService);
  cities!: City[];
  //value!: string;
  //selectedCities!: City[];

  exampleForm: FormGroup;
 check!:boolean;
  formSubmitted = false;

  constructor(private fb: FormBuilder) {
    this.exampleForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      country: ['', Validators.required],
      password:['',Validators.required],date:['',Validators.required],
      age:['',Validators.required],
     checked:[false]
    });

  }

  ngOnInit(): void {


    this.exampleForm.get('checked')?.valueChanges.subscribe(value => {
  this.check=value
});

    this.cities = [
      { name: 'New York', code: 'NY' },
      { name: 'Rome', code: 'RM' },
      { name: 'London', code: 'LDN' },
      { name: 'Istanbul', code: 'IST' },
      { name: 'Paris', code: 'PRS' },
    ];
  }


  onSubmit() {
    this.formSubmitted = true;
    if (this.exampleForm.valid) {
      this.messageService.add({
        severity: 'success',
        summary: 'Success',
        detail: 'Form Submitted',
        life: 3000,
      });
      this.exampleForm.reset();
      this.formSubmitted = false;
    }
  }

  isInvalid(controlName: string) {
    const control = this.exampleForm.get(controlName);
    return control?.invalid && (control.touched || this.formSubmitted);
  }
}
