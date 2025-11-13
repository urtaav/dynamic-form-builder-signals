import { Component, input } from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { FormField } from '../../../models/field';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-select-field',
  imports: [MatSelectModule, MatFormFieldModule],
  template: `
    <mat-form-field appearance="outline" class="w-full">
      <mat-label>{{field().label}}</mat-label>
      <mat-select [required]="field().required">
        @if(field().options){
          @for (option of field().options; track option.value) {
            <mat-option [value]="option.value">{{option.label}}</mat-option>
          } 
        } @else {
           @for (option of [1,2,3,4]; track option) {
                <mat-option [value]="'option ' + option">option {{option}}</mat-option>
           }
        }
      </mat-select>
    </mat-form-field>
  `,
  styles: ``,
})
export class SelectField {
  field = input.required<FormField>();
}
