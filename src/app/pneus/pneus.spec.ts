import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pneus } from './pneus';

describe('Pneus', () => {
  let component: Pneus;
  let fixture: ComponentFixture<Pneus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pneus],
    }).compileComponents();

    fixture = TestBed.createComponent(Pneus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
