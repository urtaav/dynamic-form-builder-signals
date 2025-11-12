import { computed, Injectable, signal } from '@angular/core';
import { FormRow } from '../models/form';
import { FormField } from '../models/field';
import { never } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Form {
  private _rows = signal<FormRow[]>([]);
  private _selectedFieldId = signal<string | null>(null);
  public readonly rows = this._rows.asReadonly();

  public readonly selectedFieldId = computed(() =>
    this._rows()
      .flatMap(row => row.fields)
      .find(f => f.id === this._selectedFieldId())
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
    console.log("setSelectedField", fieldId)
    this._selectedFieldId.set(fieldId);
  }

  updateField(fieldId: string, data: Partial<FormField>) {
    const rows = this._rows();
    const newRows = rows.map(row => ({
      ...row,
      fields: row.fields.filter(f => f.id === fieldId ? { ...f, data } : f)
    }));
    this._rows.set(newRows);
  }
}
