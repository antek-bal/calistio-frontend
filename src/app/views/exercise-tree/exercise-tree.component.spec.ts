import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExerciseTreeComponent } from './exercise-tree.component';

describe('ExerciseTreeComponent', () => {
  let component: ExerciseTreeComponent;
  let fixture: ComponentFixture<ExerciseTreeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExerciseTreeComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ExerciseTreeComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
