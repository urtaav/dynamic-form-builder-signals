import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FieldPalette } from './field-palette';

describe('FieldPalette', () => {
  let component: FieldPalette;
  let fixture: ComponentFixture<FieldPalette>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FieldPalette]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FieldPalette);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
