import { Component } from '@angular/core';
import { FormEditor } from "./form-editor/form-editor";

@Component({
  selector: 'app-main-canvas',
  imports: [FormEditor],
  template: `
    <div class="p-4 bg-white rounded-lg h-[calc(100vh-150px)] overflow-y-auto border-gray-200 shadow-sm">
      <div class="p-4 border-b border-gray-200">
        <h3 class="text-xl font-medium">Form Canvas</h3>
      </div>
      <app-form-editor/>
    </div>
  `,
  styles: ``,
})
export class MainCanvas {

}
