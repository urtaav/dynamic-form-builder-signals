import { NgComponentOutlet } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { FieldTypes } from '../../../services/field-types';
import { FormField } from '../../../models/field';

@Component({
  selector: 'app-field-preview',
  imports: [NgComponentOutlet],
  template: `<ng-container [ngComponentOutlet]="previewComponent()" [ngComponentOutletInputs]="{ field: field()}"></ng-container>`,
  styles: ``,
})
export class FieldPreview {
  fieldTypesService = inject(FieldTypes)

  field = input.required<FormField>();

  previewComponent = computed(() => {
    return this.fieldTypesService.getFieldType(this.field().type)?.component ?? null;
    // return type?.component ?? null;
  });

}
