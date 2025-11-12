import { Component, computed, inject, input } from '@angular/core';
import { FormField } from '../../../models/field';
import { FieldTypes } from '../../../services/field-types';
import { NgComponentOutlet, TitleCasePipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Form } from '../../../services/form';
@Component({
  selector: 'app-form-field-component',
  imports: [NgComponentOutlet, TitleCasePipe, MatButtonModule, MatIconModule],
  template: `
    <div class="bg-white p-4 pt-1 rounded-lg shadow-sm border border-gray-200 hover:border-black cursor-pointer">
      <div class="flex items-center justify-between mb-1">
        <span class="text-sm">{{field().type | titlecase}}</span>
        <button mat-icon-button (click)="deleteField($event)"><mat-icon class="mr-2">delete</mat-icon></button>
      </div>
      <ng-container [ngComponentOutlet]="previewComponent()" [ngComponentOutletInputs]="{ field: field()}"></ng-container>
    </div>
  `,
  styles: ``,
})
export class FormFieldComponent {
  field = input.required<FormField>();
  fieldTypesService = inject(FieldTypes);
  formService = inject(Form);

  previewComponent = computed(() => {
    const type = this.fieldTypesService.getFieldType(this.field().type);
    return type?.component ?? null;
  });

  deleteField(event: Event){
    event.stopPropagation();
    this.formService.deleteField(this.field().id);
  }

}
