// src/app/field-types.service.ts
import { Injectable } from '@angular/core';
import { FieldTypeDefinition } from '../models/models';

@Injectable({ providedIn: 'root' })
export class FieldTypesService {
  private types: FieldTypeDefinition[] = [
    {
      type: 'text',
      label: 'Text',
      icon: 'text_fields',
      defaultConfig: { label: 'Text', placeholder: 'Escribe...', required: false, value: '' },
      settingsConfig: [
        { type: 'text', key: 'label', label: 'Label' },
        { type: 'text', key: 'placeholder', label: 'Placeholder' },
        { type: 'checkbox', key: 'required', label: 'Requerido' },
      ],
    },
    {
      type: 'number',
      label: 'Number',
      icon: 'numbers',
      defaultConfig: { label: 'Number', placeholder: '0', required: false, inputType: 'number', value: null },
      settingsConfig: [
        { type: 'text', key: 'label', label: 'Label' },
        { type: 'text', key: 'placeholder', label: 'Placeholder' },
        { type: 'checkbox', key: 'required', label: 'Requerido' },
      ],
    },
    {
      type: 'select',
      label: 'Select',
      icon: 'arrow_drop_down_circle',
      defaultConfig: { label: 'Select', required: false, options: [{ label: 'Option 1', value: '1' }], value: null },
      settingsConfig: [
        { type: 'text', key: 'label', label: 'Label' },
        { type: 'dynamic-options', key: 'options', label: 'Options' },
        { type: 'checkbox', key: 'required', label: 'Requerido' },
      ],
    },
    {
      type: 'checkbox',
      label: 'Checkbox',
      icon: 'check_box',
      defaultConfig: { label: 'Checkbox', required: false, value: false },
      settingsConfig: [
        { type: 'text', key: 'label', label: 'Label' },
      ],
    },
  ];

  getAll() {
    return this.types;
  }

  get(type: string) {
    return this.types.find(t => t.type === type);
  }
}
