import { Component, inject, signal } from '@angular/core';
import { FormElementsMenu } from "./components/form-elements-menu/form-elements-menu";
import { MainCanvas } from "./components/main-canvas/main-canvas";
import { FieldSettings } from "./components/field-settings/field-settings";
import { DragDropModule } from '@angular/cdk/drag-drop';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Form } from './services/form';
import { AcuseViewerComponent } from './acuse-viewer/acuse-viewer';

@Component({
  selector: 'app-root',
  imports: [FormElementsMenu, MainCanvas, FieldSettings, DragDropModule,MatButtonModule,MatIconModule,AcuseViewerComponent],
  template: `
    <div class="flex flex-col h-screen bg-gray-100 px-4">
      <div class="flex flex-col gap-1 items-center justify-center py-10">
        <h1 class="text-2xl tracking-wide font-medium">
          Angular Forms Designer
        </h1>
        <p class="text-gray-500">
          Create beautiful, responsive forms with Angular Material and TailwindCSS
        </p>
      </div>
      <div class="flex gap-4 relative" cdkDropListGroup>
        <app-form-elements-menu class="w-64"/>
        <app-main-canvas class="flex-1"/>
        <app-field-settings class="w-64"/>
        <button mat-flat-button class="!absolute -top-[50px] right-0" (click)="formService.exportForm()">
          Export Form 
          <mat-icon>download</mat-icon>
        </button>
      </div>
    </div>

    <app-acuse-viewer></app-acuse-viewer>
  `,
  styles: [],
})
export class App {
  formService = inject(Form);
}
