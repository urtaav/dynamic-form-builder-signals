import { computed, inject, Injectable, signal } from '@angular/core';
import { FormRow } from '../models/form';
import { FormField } from '../models/field';
import { FieldTypes } from './field-types';

@Injectable({
  providedIn: 'root',
})
export class Form {
  private _rows = signal<FormRow[]>([]);
  private _selectedFieldId = signal<string | null>(null);
  public readonly rows = this._rows.asReadonly();
  private fieldTypesService = inject(FieldTypes);

  public readonly selectedField = computed(() =>
    this._rows()
      .flatMap((row) => row.fields)
      .find((f) => f.id === this._selectedFieldId())
  );


  constructor() {
    this._rows.set([
      {
        id: crypto.randomUUID(),
        fields: []
      }
    ])
  }

  addField(field: FormField, rowId: string, index?: number) {
    const rows = this._rows();
    const newRows = rows.map(row => {
      if (row.id === rowId) {
        const updateFields = [...row.fields];
        if (index !== undefined) {
          updateFields.splice(index, 0, field);
        } else {
          updateFields.push(field);
        }
        return { ...row, fields: updateFields };
      }
      return row;
    });
    this._rows.set(newRows);
  }

  deleteField(fieldId: string) {
    const rows = this._rows();
    const newRows = rows.map(row => ({
      ...row,
      fields: row.fields.filter(f => f.id !== fieldId)
    }));
    this._rows.set(newRows);
  }

  addRow() {
    const rows = this._rows();
    const newRow: FormRow = {
      id: crypto.randomUUID(),
      fields: []
    };
    this._rows.set([...rows, newRow]);
  }

  deleteRow(rowId: string) {
    if (this._rows().length === 1) return;

    const rows = this._rows();
    const newRows = rows.filter(row => row.id !== rowId);
    this._rows.set(newRows);
  }

  moveField(fieldId: string, sourcerRowId: string, targetRowId: string, targetIndex: number = -1) {
    const rows = this._rows();
    let fieldToMove: FormField | undefined;
    let sourceRowIndex = -1;
    let sourceFieldIndex = -1;
    rows.forEach((row, rowIndex) => {
      if (row.id === sourcerRowId) {
        sourceRowIndex = rowIndex;
        sourceFieldIndex = row.fields.findIndex(f => f.id === fieldId);
        if (sourceFieldIndex >= 0) {
          fieldToMove = row.fields[sourceFieldIndex];
        }
      }
    });
    if (!fieldToMove) return;
    const newRows = [...rows];
    const fieldWithRemovedField = newRows[sourceRowIndex].fields.filter(f => f.id !== fieldId);
    newRows[sourceRowIndex].fields = fieldWithRemovedField;

    const targetRowIndex = newRows.findIndex(r => r.id === targetRowId);

    if (targetIndex >= 0) {
      const targetFields = [...newRows[targetRowIndex].fields];
      targetFields.splice(targetIndex, 0, fieldToMove);
      newRows[targetRowIndex].fields = targetFields;
    }
    this._rows.set(newRows);
  }

  setSelectedField(fieldId: string) {
    this._selectedFieldId.set(fieldId);
  }

  updateField(fieldId: string, data: Partial<FormField>) {

    const rows = this._rows();
    const newRows = rows.map(row => ({
      ...row,
      fields: row.fields.map((f) => (f.id === fieldId ? { ...f, ...data } : f))
    }));
    console.log(newRows);
    this._rows.set(newRows);
  }

  moveRowUp(rowId: string) {
    const rows = this._rows();
    const index = rows.findIndex(r => r.id === rowId);
    if (index > 0) {
      const newRows = [...rows];
      const temp = newRows[index - 1];
      newRows[index - 1] = newRows[index];
      newRows[index] = temp;
      this._rows.set(newRows);
    }
  }

  moveRowDown(rowId: string) {
    const rows = this._rows();
    const index = rows.findIndex(r => r.id === rowId);
    if (index < rows.length - 1) {
      const newRows = [...rows];
      const temp = newRows[index + 1];
      newRows[index + 1] = newRows[index];
      newRows[index] = temp;
      this._rows.set(newRows);
    }
  }

  // Exporte related funcionality
  exportForm() {
    const formCode = this.generateFormCode();
    const blob = new Blob([formCode], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'form.ts';
    link.click();
    window.URL.revokeObjectURL(url);
  }

  generateFormCode(): string {
    let code = this.generateImports();
    code += this.generateComponentDecorator();
    code += ` template: \`\n`;
    code += ` <form class="flex flex-col gap-4">\n`;
    for (const row of this._rows()) {
      if (row.fields.length > 0) {
        code += ` <div class="flex gap-4 flex-wrap">\n`;
        for (const field of row.fields) {
          code += ` <div class="flex-1">\n`;
          code += this.generateFieldCode(field);
          code += ` </div">\n`;
        }
        code += ` </div">\n`;
      }
    }
    code += ` </form">\n`;
    code += ` \`\n`;
    code += ` })\n`;
    code += ` export class GenerateComponent {\n`;
    code += ` }\n`;
    return code;
  }

  generateFieldCode(field: FormField): string {
    const fieldDef = this.fieldTypesService.getFieldType(field.type);
    return fieldDef?.generateCode(field) || '';
  }
  generateImports(): string {
    return (
      `import { Component, inject } from '@angular/core';\n` +
      `import { CommonModule } from '@angular/common';\n` +
      `import { FormsModule } from '@angular/forms'\n;` +
      `import { MatFormFieldModule } from '@angular/material/form-field';\n` +
      `import { MatInputModule } from '@angular/material/input';\n` +
      `import { MatSelectModule } from '@angular/material/select';\n` +
      `import { MatCheckboxModule } from '@angular/material/checkbox';\n` +
      `import { MatRadioModule } from '@angular/material/radio';\n` +
      `import { MatDatePickerModule } from '@angular/material/datepicker';\n` +
      `import { MatNativeDataModule } from '@angular/material/core';\n` +
      `import { MatButtonModule } from '@angular/material/button';\n\n`
    )
  }
  generateComponentDecorator(): string {
    return (
      `@Component({\n` +
      `  selector: 'app-generated-component',\n` +
      `  standalone: true,\n` +
      `  imports: [\n` +
      `    CommonModule,\n` +
      `    FormsModule,\n` +
      `    MatFormFieldModule,\n` +
      `    MatInputModule,\n` +
      `    MatSelectModule,\n` +
      `    MatCheckboxModule,\n` +
      `    MatRadioModule,\n` +
      `    MatDatepickerModule,\n` +
      `    MatNativeDateModule,\n` +
      `    MatButtonModule\n` +
      `  ],\n` +
      `  templateUrl: './generated-component.component.html',\n` +
      `  styleUrls: ['./generated-component.component.scss']\n` +
      `})\n`
    );
  }
}



