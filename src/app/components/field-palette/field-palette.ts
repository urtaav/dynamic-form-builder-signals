// src/app/field-palette.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { FieldTypesService } from '../../services/field-types.service';

@Component({
  selector: 'app-field-palette',
  standalone: true,
  imports: [CommonModule, DragDropModule],
  template: `
    <div class="p-3">
      <h4>Paleta</h4>
      <div
        cdkDropList
        id="palette"
        [cdkDropListData]="types"
        class="flex flex-col gap-2"
        cdkDropListSortingDisabled="true"
      >
        <div *ngFor="let t of types" cdkDrag [cdkDragData]="t" class="p-2 border rounded bg-white cursor-grab">
          <div class="flex items-center gap-2">
            <span class="material-icons">{{t.icon}}</span>
            <strong>{{t.label}}</strong>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class FieldPalette {
  private ft: FieldTypesService = inject(FieldTypesService);
  
  types = this.ft.getAll();
  constructor() {}
}
