// src/app/field-settings.component.ts
import { Component, Input, Output, EventEmitter, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormField } from '../../models/models';
import { FieldTypesService } from '../../services/field-types.service';

@Component({
  selector: 'app-field-settings',
  standalone: true,
  imports: [CommonModule, MatFormFieldModule, MatInputModule, FormsModule, MatCheckboxModule],
  template: `
    <div *ngIf="field" class="p-3 bg-white rounded shadow">
      <h4>Settings</h4>

      <mat-form-field appearance="outline" class="w-full">
        <mat-label>Label</mat-label>
        <input matInput [(ngModel)]="field.label" (ngModelChange)="emit('label',$event)" />
      </mat-form-field>

      <mat-form-field appearance="outline" class="w-full mt-2">
        <mat-label>Placeholder</mat-label>
        <input matInput [(ngModel)]="field.placeholder" (ngModelChange)="emit('placeholder',$event)"/>
      </mat-form-field>

      <mat-checkbox class="mt-2" [(ngModel)]="field.required" (ngModelChange)="emit('required',$event)">Requerido</mat-checkbox>

      <div *ngIf="field.type === 'select'" class="mt-2">
        <h5>Options</h5>
        <div *ngFor="let o of field.options || []; let i = index" class="flex gap-2 items-center">
          <input [(ngModel)]="o.label" (ngModelChange)="emitOption(i,'label',$event)" placeholder="Label" />
          <input [(ngModel)]="o.value" (ngModelChange)="emitOption(i,'value',$event)" placeholder="Value" />
          <button (click)="remove(i)">x</button>
        </div>
        <button (click)="add()">+ Option</button>
      </div>
    </div>
  `,
})
export class FieldSettingsComponent {
  private ft: FieldTypesService =  inject(FieldTypesService);
  @Input() field?: FormField;
  @Output() change = new EventEmitter<{key:string, value:any}>();
  @Output() optionsChange = new EventEmitter<any>();

  constructor() {}

  emit(key: string, value: any) {
    this.change.emit({ key, value });
  }

  add() {
    this.field!.options = [...(this.field!.options || []), { label: 'New', value: crypto.randomUUID().slice(0,6) }];
    this.optionsChange.emit(this.field!.options);
  }

  remove(i:number) {
    this.field!.options!.splice(i,1);
    this.optionsChange.emit(this.field!.options);
  }

  emitOption(i:number, key:string, value:any) {
    (this.field!.options![i] as any)[key] = value;
    this.optionsChange.emit(this.field!.options);
  }
}
