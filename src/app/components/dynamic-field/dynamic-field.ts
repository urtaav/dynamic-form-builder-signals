// src/app/dynamic-field.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormField } from '../../models/models';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';

@Component({
  selector: 'app-dynamic-field',
  standalone: true,
  imports: [CommonModule, FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatCheckboxModule],
  template: `
    <div class="p-2">
      <ng-container [ngSwitch]="field.type">
        <mat-form-field *ngSwitchCase="'text'" appearance="outline" class="w-full">
          <mat-label>{{field.label}}</mat-label>
          <input matInput [(ngModel)]="field.value" [placeholder]="field.placeholder ?? ''" />
        </mat-form-field>

        <mat-form-field *ngSwitchCase="'number'" appearance="outline" class="w-full">
          <mat-label>{{field.label}}</mat-label>
          <input matInput type="number" [(ngModel)]="field.value" [placeholder]="field.placeholder ?? ''" />
        </mat-form-field>

        <mat-form-field *ngSwitchCase="'select'" appearance="outline" class="w-full">
          <mat-label>{{field.label}}</mat-label>
          <mat-select [(ngModel)]="field.value">
            <mat-option *ngFor="let o of field.options || []" [value]="o.value">{{o.label}}</mat-option>
          </mat-select>
        </mat-form-field>

        <mat-checkbox *ngSwitchCase="'checkbox'" [(ngModel)]="field.value">{{field.label}}</mat-checkbox>

        <div *ngSwitchDefault>
          <small>Tipo: {{field.type}}</small>
        </div>
      </ng-container>
    </div>
  `,
})
export class DynamicField {
  @Input({ required: true }) field!: FormField;
}
