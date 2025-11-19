// src/app/acuse-viewer.component.ts
import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DragDropModule, CdkDragDrop } from '@angular/cdk/drag-drop';
import { MatButtonModule } from '@angular/material/button';
import { FieldPalette } from '../components/field-palette/field-palette';
import { DynamicField } from '../components/dynamic-field/dynamic-field';
import { FieldSettingsComponent } from '../components/field-settings-component/field-settings-component';
import { AcuseService } from '../services/acuse.service';
import { FieldTypesService } from '../services/field-types.service';

@Component({
  selector: 'app-acuse-viewer',
  standalone: true,
  imports: [CommonModule, FieldPalette, DragDropModule, DynamicField, FieldSettingsComponent, MatButtonModule],
  template: `
    <div class="grid grid-cols-4 gap-4 p-4">
      <!-- Paleta -->
      <div class="col-span-1">
        <app-field-palette></app-field-palette>
        <div class="mt-4">
          <button mat-raised-button (click)="addSeccion1()">+ 1 Col</button>
          <button mat-raised-button (click)="addSeccion2()">+ 2 Cols</button>
          <button mat-raised-button color="primary" (click)="download()">Export JSON</button>
        </div>
      </div>

      <!-- Lienzo -->
      <div class="col-span-2">
        <div *ngFor="let acuse of acuseService.acuses(); let ai=index" class="mb-6 p-3 border rounded">
          <h3>{{acuse.nombre}}</h3>
          <div *ngFor="let s of acuse.secciones" class="mt-4 p-3 border rounded">
            <strong>{{s.dsNombre}}</strong>

            <div *ngFor="let r of s.registros" class="mt-2 grid" [ngStyle]="{'grid-template-columns': s.qtTipo === 1 ? '1fr' : (s.qtTipo === 2 ? 'repeat(2,1fr)' : 'repeat('+s.qtTipo+',1fr)')}">
              <div *ngFor="let c of r.columnas">
                <!-- columna = zona drop target -->
                <div
                  class="h-[calc(100vh-150px)] p-2 border rounded bg-white"
                  cdkDropList
                  [cdkDropListData]="{acuseId: acuse.id, seccionId: s.id, registroId: r.id, columnaId: c.id}"
                  (cdkDropListDropped)="onDrop($event)"
                >
                  <app-dynamic-field [field]="c.field"></app-dynamic-field>
                </div>

                <!-- settings inline: al dar click selecciona (para demo usamos settings siempre visible) -->
                <app-field-settings
                  [field]="c.field"
                  (change)="fieldChange(acuse.id, s.id, r.id, c.id, $event)"
                  (optionsChange)="fieldChange(acuse.id, s.id, r.id, c.id, {key: 'options', value: $event})"
                ></app-field-settings>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Inspector / JSON -->
      <div class="col-span-1">
        <h4>Inspector</h4>
        <pre class="whitespace-pre-wrap">{{acuseService.exportJson()}}</pre>
      </div>
    </div>
  `,
  styles: [` `]
})
export class AcuseViewerComponent {
  acuseService = inject(AcuseService);
  ft = inject(FieldTypesService);

  // usa el primer acuse (demo) para agregar secciones
  private get firstAcuseId() {
    return this.acuseService.acuses()[0]?.id;
  }

  addSeccion1() {
    const id = this.firstAcuseId;
    if (id) this.acuseService.addSeccionUnaColumna(id);
  }

  addSeccion2() {
    const id = this.firstAcuseId;
    if (id) this.acuseService.addSeccionDosColumnas(id);
  }

  // cuando sueltas desde la paleta a una columna
  onDrop(event: CdkDragDrop<any>) {
    const dest = event.container.data as { acuseId:string, seccionId:string, registroId:string, columnaId:string } | undefined;
    const src = event.item.data; // fieldTypeDefinition
    if (!dest) return;

    // creamos un nuevo field con la configuración por defecto del tipo
    const newField = {
      type: src.type,
      label: src.defaultConfig?.label ?? src.label,
      placeholder: src.defaultConfig?.placeholder ?? '',
      required: !!src.defaultConfig?.required,
      options: src.defaultConfig?.options ? JSON.parse(JSON.stringify(src.defaultConfig.options)) : undefined,
      value: src.defaultConfig?.value ?? ''
    };

    this.acuseService.addFieldToColumn(dest.acuseId, dest.seccionId, dest.registroId, dest.columnaId, newField);
  }

  fieldChange(acuseId: string, seccionId: string, registroId: string, columnaId: string, ev: any) {
    // ev either {key,value} or options change
    if (ev?.key && ev.hasOwnProperty('value')) {
      this.acuseService.updateField(acuseId, seccionId, registroId, columnaId, { [ev.key]: ev.value });
    } else if (Array.isArray(ev)) {
      this.acuseService.updateField(acuseId, seccionId, registroId, columnaId, { options: ev });
    } else if (ev?.key === 'options') {
      this.acuseService.updateField(acuseId, seccionId, registroId, columnaId, { options: ev.value });
    }
  }

  download() {
    const json = this.acuseService.exportJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'acuses.json';
    a.click();
    URL.revokeObjectURL(url);
  }
}
