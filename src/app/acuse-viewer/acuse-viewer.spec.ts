import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AcuseViewer } from './acuse-viewer';

describe('AcuseViewer', () => {
  let component: AcuseViewer;
  let fixture: ComponentFixture<AcuseViewer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AcuseViewer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AcuseViewer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
