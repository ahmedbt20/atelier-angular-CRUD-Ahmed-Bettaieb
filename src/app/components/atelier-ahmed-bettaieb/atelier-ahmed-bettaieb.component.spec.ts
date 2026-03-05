import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtelierAhmedBettaiebComponent } from './atelier-ahmed-bettaieb.component';

describe('AtelierAhmedBettaiebComponent', () => {
  let component: AtelierAhmedBettaiebComponent;
  let fixture: ComponentFixture<AtelierAhmedBettaiebComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AtelierAhmedBettaiebComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AtelierAhmedBettaiebComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
