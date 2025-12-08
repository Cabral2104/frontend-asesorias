import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarSolicitud } from './editar-solicitud';

describe('EditarSolicitud', () => {
  let component: EditarSolicitud;
  let fixture: ComponentFixture<EditarSolicitud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarSolicitud]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditarSolicitud);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
