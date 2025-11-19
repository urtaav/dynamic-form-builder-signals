// src/app/models.ts
import { Type } from '@angular/core';

export interface OptionItem {
  label: string;
  value: string;
}

export interface FormField {
  id: string;
  type: string;
  label: string;
  required: boolean;
  inputType?: string;
  placeholder?: string;
  options?: OptionItem[];
  value?: any;
}

export interface FieldSettingsDefinition {
  type: 'text' | 'number' | 'checkbox' | 'select' | 'radio' | 'dynamic-options';
  key: string;
  label: string;
  options?: OptionItem[];
}

export interface FieldTypeDefinition {
  type: string;
  label: string;
  icon?: string;
  defaultConfig: Partial<FormField>;
  settingsConfig: FieldSettingsDefinition[];
  component?: Type<unknown>;
  generateCode?: (field: FormField) => string;
}

export interface Estilo {
  idEstilo: number | null;
  dsColor: string;
  dsFuente: string;
  dsNombre: string;
  qtAlineacionH: number;
  qtNegrita: number;
  qtTamanio: number;
}

export interface Columna {
  id: string;
  qtPosicion: number;
  dsValor: string;
  estilo: Estilo;
  field: FormField;
}

export interface Registro {
  id: string;
  fgVisible: number;
  qtPosicion: number;
  columnas: Columna[];
}

export interface Seccion {
  id: string;
  dsNombre: string;
  dsTitulo: string;
  fgVisible: number;
  qtPosicion: number;
  qtTipo: number;
  estilo: Estilo;
  registros: Registro[];
}

export interface Acuse {
  id: string;
  nombre: string;
  secciones: Seccion[];
}
