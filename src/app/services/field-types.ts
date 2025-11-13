import { Injectable } from '@angular/core';
import { FieldTypeDefinition } from '../models/field';
import { TextField } from '../components/field-types/text-field/text-field';
import { CheckboxField } from '../components/field-types/checkbox-field/checkbox-field';
import { SelectField } from '../components/field-types/select-field/select-field';

const TEXT_FIELD_DEFINITION: FieldTypeDefinition = {
  type: 'text',
  label: 'Text Field',
  icon: 'text_fields',
  defaultConfig: {
    label: 'Text Field',
    required: false
  },
  settingsConfig: [
    { type: 'text', key: 'label', label: 'Label' },
    { type: 'text', key: 'placeholder', label: 'Placeholder' },
    { type: 'checkbox', key: 'required', label: 'Required' },
    {
      type: 'select', key: 'inputType', label: 'Input Type',
      options: [
        { value: 'text', label: 'Text' },
        { value: 'number', label: 'Number' },
        { value: 'email', label: 'Email' },
        { value: 'tel', label: 'Phone' },
      ]
    }
  ],
  component: TextField,
  generateCode: (field) => `
    <mat-form-field class="w-full">
      <mat-label>{{field().label}}</mat-label>
      <input  matInput  [type]="field().inputType || 'text'" [required]="field().required"
      [placeholder]="field().placeholder || ''"/>
    </mat-form-field>
  
  `
}
const SELECT_FIELD_DEFINITION: FieldTypeDefinition = {
  type: 'select',
  label: 'Dropdown',
  icon: 'arrow_drop_down_circle',
  defaultConfig: {
    label: 'Select',
    required: false,
    options: [
      { value: 'option-1', label: 'Option 1' },
      { value: 'option-2', label: 'Option 2' },
      { value: 'option-3', label: 'Option 3' },
    ]
  },

  settingsConfig: [
    { type: 'text', key: 'label', label: 'Label' },
    { type: 'checkbox', key: 'required', label: 'Required' },
    { type: 'dynamic-options', key: 'options', label: 'Dropdown Options' },
  ],
  component: SelectField,
  generateCode: (field) => `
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
  `
}
const CHECKBOX_FIELD_DEFINITION: FieldTypeDefinition = {
  type: 'checkbox',
  label: 'Checkbox',
  icon: 'check_box',
  defaultConfig: {
    label: 'Checkbox',
    required: false
  },

  settingsConfig: [
    { type: 'text', key: 'label', label: 'Label' },
    { type: 'checkbox', key: 'required', label: 'Required' },
  ],
  component: CheckboxField,
    generateCode: (field) => `
    <mat-checkbox [required]="field().required">
      {{field().label}}
    </mat-checkbox>
  `
}


@Injectable({
  providedIn: 'root',
})
export class FieldTypes {

  fieldTypes = new Map<string, FieldTypeDefinition>([
    ['text', TEXT_FIELD_DEFINITION],
    ['checkbox', CHECKBOX_FIELD_DEFINITION],
    ['select', SELECT_FIELD_DEFINITION]
  ]);

  getFieldType(type: string): FieldTypeDefinition | undefined {
    return this.fieldTypes.get(type);
  }

  getAllFieldTypes(): FieldTypeDefinition[] {
    return Array.from(this.fieldTypes.values());
  }
}
