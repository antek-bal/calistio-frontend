import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkoutActiveComponent } from './workout-active.component';

describe('WorkoutActiveComponent', () => {
  let component: WorkoutActiveComponent;
  let fixture: ComponentFixture<WorkoutActiveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkoutActiveComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(WorkoutActiveComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
