import { Component, computed, inject } from '@angular/core';
import { Form } from '../../services/form';
import { FieldTypes } from '../../services/field-types';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { DynamicOptions } from "../field-types/dynamic-options/dynamic-options";

@Component({
  selector: 'app-field-settings',
  imports: [MatFormFieldModule, MatInputModule, FormsModule, MatSelectModule, MatCheckboxModule, DynamicOptions],
  template: `
    <div class="p-4 bg-white rounded-lg h-[calc(100vh-150px)] overflow-y-auto border-gray-200 shadow-sm">
        @if(formService.selectedField(); as selectedField){
          <h3 class="text-xl font-medium mb-6">Field Propeties</h3>
          <div class="flex flex-col gap-6">
            @for (setting of fieldSettings(); track setting.key) {
              @switch (setting.type) {
                  @case ('text') {
                    <mat-form-field appearance="outline" class="w-full">
                        <mat-label>{{setting.label}}</mat-label>
                        <input 
                        matInput
                        [ngModel]="fieldValues()[setting.key]"
                        (ngModelChange)="updateField(selectedField.id, setting.key, $event)"/>
                    </mat-form-field>
                  }
                  @case ('checkbox') {
                    <mat-checkbox
                    [ngModel]="fieldValues()[setting.key]"
                    (ngModelChange)="updateField(selectedField.id, setting.key, $event)">
                    {{setting.label}}
                    </mat-checkbox>
                  }
                  @case ('select') {
                    <mat-form-field appearance="outline" class="w-full">
                      <mat-label>{{setting.label}}</mat-label>
                      <mat-select
                      [ngModel]="fieldValues()[setting.key]"
                      (ngModelChange)="updateField(selectedField.id, setting.key, $event)">
                        @for(option of setting.options || []; track option.value){
                          <mat-option [value]="option.value">{{option.label}}</mat-option>
                        }
                      </mat-select>
                    </mat-form-field>
                  }
                    @case ('dynamic-options') {
                    <app-dynamic-options [title]="setting.label" [options]="fieldValues()[setting.key]" (optionsChange)="updateField(selectedField.id, setting.key, $event)"/>
                  }
              }
            }
          </div>
        }
  </div>
  `,
  styles: ``,
})
export class FieldSettings {
  formService = inject(Form);
  fieldTypeService = inject(FieldTypes);

  fieldSettings = computed(() => {
    const field = this.formService.selectedField();
    if (!field) return [];

    const fieldDef = this.fieldTypeService.getFieldType(field.type);
    return fieldDef?.settingsConfig || [];
  });

  fieldValues = computed(() => {
    const field = this.formService.selectedField();
    if (!field) return {};
    return field as any;
  });

  updateField(fieldId: string, key: string, value: any) {
    console.log(fieldId, { [key]: value })
    this.formService.updateField(fieldId, { [key]: value });
  }
}
