import { Component, inject, signal } from '@angular/core';
import { FormEditor } from "./form-editor/form-editor";
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { FormPreview } from './form-preview/form-preview';
import { MatAnchor } from "@angular/material/button";
import { MatIcon } from "@angular/material/icon";
import { Form } from '../../services/form';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-main-canvas',
  imports: [CommonModule,FormsModule, FormEditor, FormPreview, MatButtonToggleModule, MatAnchor, MatIcon],
  template: `
    <div class="p-4 bg-white rounded-lg h-[calc(100vh-150px)] overflow-y-auto border-gray-200 shadow-sm">
      <div class="pb-4 border-b border-gray-200 flex gap-2 items-center">
        <h3 class="text-xl font-medium">Form Canvas {{activeTab()}}</h3>
        <mat-button-toggle-group  [(value)]="activeTab" hideSigleSelectionIndicator="true">
          <mat-button-toggle value="editor">Editor Mode</mat-button-toggle>
          <mat-button-toggle value="preview">Preview Mode</mat-button-toggle>
        </mat-button-toggle-group>
        @if (activeTab() === 'editor') {
          <div class="flex-1"></div>
          <button mat-flat-button (click)="formService.addRow()">Add row
            <mat-icon class="ml-2">add_circle</mat-icon>
          </button>
        }

      </div>
      @if (activeTab() === 'editor') {
        <app-form-editor/>
      } @else {
        <app-form-preview/>
      }
  
    </div>
  `,
  styles: ``,
})
export class MainCanvas {
  activeTab = signal<'preview' | 'editor'>('editor');
  formService = inject(Form);
}
