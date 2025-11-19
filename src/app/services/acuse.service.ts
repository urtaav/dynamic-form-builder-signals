// src/app/acuse.service.ts
import { Injectable, signal, computed } from '@angular/core';
import { Acuse, Seccion, Registro, Columna, Estilo, FormField } from '../models/models';
import { FieldTypesService } from './field-types.service';

@Injectable({ providedIn: 'root' })
export class AcuseService {
  private _acuses = signal<Acuse[]>([]);
  acuses = computed(() => this._acuses());

  constructor(private ft: FieldTypesService) {
    // seed: crea un acuse por defecto
    const id = crypto.randomUUID();
    this._acuses.set([{
      id,
      nombre: 'Acuse demo',
      secciones: []
    }]);
  }

  addAcuse(nombre = 'Acuse nuevo') {
    const acuse: Acuse = { id: crypto.randomUUID(), nombre, secciones: [] };
    this._acuses.update(list => [...list, acuse]);
    return acuse.id;
  }

  // crear secciones similares a tus create_seccion_*
  addSeccionUnaColumna(acuseId: string) {
    this.addSeccion(acuseId, 1, 'Sección de una columna', 1);
  }

  addSeccionDosColumnas(acuseId: string) {
    this.addSeccion(acuseId, 2, 'Sección de dos columnas', 2);
  }

  private addSeccion(acuseId: string, tipo: number, nombre: string, columnasPorRegistro: number) {
    const seccion: Seccion = {
      id: crypto.randomUUID(),
      dsNombre: nombre,
      dsTitulo: '',
      fgVisible: 1,
      qtPosicion: this.nextPosicionSeccion(acuseId),
      qtTipo: tipo,
      estilo: this.baseEstilo(tipo),
      registros: [ this.createRegistro(columnasPorRegistro) ]
    };
    this._acuses.update(acuses => acuses.map(a => a.id === acuseId ? { ...a, secciones: [...a.secciones, seccion] } : a));
  }

  private createRegistro(numCols: number): Registro {
    return {
      id: crypto.randomUUID(),
      fgVisible: 1,
      qtPosicion: 1,
      columnas: Array.from({ length: numCols }).map((_, i) => this.createColumna(i+1))
    };
  }

  private createColumna(pos: number): Columna {
    const ft = this.ft.get('text')!;
    const field: FormField = {
      id: crypto.randomUUID(),
      type: ft.type,
      label: ft.defaultConfig.label || `Columna ${pos}`,
      required: !!ft.defaultConfig.required,
      placeholder: ft.defaultConfig.placeholder || '',
      options: ft.defaultConfig.options ? JSON.parse(JSON.stringify(ft.defaultConfig.options)) : undefined,
      value: ft.defaultConfig.value ?? ''
    };
    return {
      id: crypto.randomUUID(),
      qtPosicion: pos,
      dsValor: '',
      estilo: this.baseEstilo('col'),
      field
    };
  }

  private baseEstilo(nameOrType: any): Estilo {
    return {
      idEstilo: null,
      dsColor: '#000000',
      dsFuente: 'Arial',
      dsNombre: typeof nameOrType === 'string' ? `estilo-${nameOrType}` : 'estiloNormal',
      qtAlineacionH: 1,
      qtNegrita: 0,
      qtTamanio: 8,
    };
  }

  private nextPosicionSeccion(acuseId: string) {
    const acuse = this._acuses().find(a => a.id === acuseId);
    return (acuse?.secciones.length ?? 0) + 1;
  }

  // añadir un field (nuevo) a una columna específica (cuando sueltas desde la paleta)
  addFieldToColumn(acuseId: string, seccionId: string, registroId: string, columnaId: string, fieldType: Partial<FormField>) {
    this._acuses.update(acuses =>
      acuses.map(a => a.id === acuseId ? {
        ...a,
        secciones: a.secciones.map(s => s.id === seccionId ? {
          ...s,
          registros: s.registros.map(r => r.id === registroId ? {
            ...r,
            columnas: r.columnas.map(c => c.id === columnaId ? {
              ...c,
              field: {
                ...c.field,
                ...structuredClone(fieldType),
                id: crypto.randomUUID()
              }
            } : c)
          } : r)
        } : s)
      } : a)
    );
  }

  // update parcial del field (settings)
  updateField(acuseId: string, seccionId: string, registroId: string, columnaId: string, changes: Partial<FormField>) {
    this._acuses.update(acuses =>
      acuses.map(a => a.id === acuseId ? {
        ...a,
        secciones: a.secciones.map(s => s.id === seccionId ? {
          ...s,
          registros: s.registros.map(r => r.id === registroId ? {
            ...r,
            columnas: r.columnas.map(c => c.id === columnaId ? { ...c, field: { ...c.field, ...changes } } : c)
          } : r)
        } : s)
      } : a)
    );
  }

  // export JSON
  exportJson() {
    return JSON.stringify(this._acuses(), null, 2);
  }
}
