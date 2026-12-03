import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ButtonComponent } from '../../components/button/button.component';
import { ExerciseService } from '../../services/exercise.service';
import { ExerciseMuscle } from '../../interfaces/exercise-muscle';
import { Exercise } from '../../interfaces/exercise';
import { EngagementType } from '../../enums/engagement-type';
import { MuscleRole } from '../../enums/muscle-role';

@Component({
  selector: 'app-exercise-form',
  imports: [ReactiveFormsModule, ButtonComponent, RouterLink],
  templateUrl: './exercise-form.component.html',
  styleUrl: './exercise-form.component.scss',
})
export class ExerciseFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly exerciseService = inject(ExerciseService);
  private readonly cdr = inject(ChangeDetectorRef);

  protected exerciseId: string | null = null;
  protected isEditMode = false;

  protected readonly availableMuscles = [
    { id: 1, name: 'Lats' },
    { id: 2, name: 'Upper back' },
    { id: 3, name: 'Biceps' },
    { id: 4, name: 'Forearms' },
    { id: 5, name: 'Rear delts' },
    { id: 6, name: 'Core' },
    { id: 7, name: 'Lower back' },
    { id: 8, name: 'Chest' },
    { id: 9, name: 'Triceps' },
    { id: 10, name: 'Front delts' },
    { id: 11, name: 'Side delts' },
    { id: 12, name: 'Upper chest' },
    { id: 13, name: 'Hip flexors' },
  ];

  protected readonly engagementTypes = ['DYNAMIC', 'ISOMETRIC'];
  protected readonly muscleRoles = ['PRIMARY', 'SECONDARY', 'STABILIZER'];

  protected form: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    description: [''],
    muscles: this.fb.array([]),
  });

  protected get musclesArray(): FormArray {
    return this.form.get('muscles') as FormArray;
  }

  public ngOnInit(): void {
    this.exerciseId = this.route.snapshot.paramMap.get('id');
    this.isEditMode = !!this.exerciseId;

    if (this.isEditMode && this.exerciseId) {
      this.loadExerciseForEdit(this.exerciseId);
    } else {
      this.addMuscle();
    }
  }

  private createMuscleGroup(muscle?: ExerciseMuscle): FormGroup {
    const value: ExerciseMuscle = muscle ?? {
      muscleId: 1,
      muscleName: 'Lats',
      engagementType: EngagementType.DYNAMIC,
      muscleRole: MuscleRole.PRIMARY,
    };

    return this.fb.group({
      muscleId: [value.muscleId, Validators.required],
      muscleName: [value.muscleName, Validators.required],
      engagementType: [value.engagementType, Validators.required],
      muscleRole: [value.muscleRole, Validators.required],
    });
  }

  public addMuscle(): void {
    this.musclesArray.push(this.createMuscleGroup());
  }

  public removeMuscle(index: number): void {
    this.musclesArray.removeAt(index);
  }

  public onMuscleSelect(index: number, event: Event): void {
    const selectedId = Number((event.target as HTMLSelectElement).value);
    const found = this.availableMuscles.find((m) => m.id === selectedId);
    if (found) {
      this.musclesArray.at(index).patchValue({
        muscleId: found.id,
        muscleName: found.name,
      });
    }
  }

  private loadExerciseForEdit(id: string): void {
    this.exerciseService.getExerciseById(id).subscribe({
      next: (exercise) => {
        this.form.patchValue({
          name: exercise.name,
          description: exercise.description,
        });

        this.musclesArray.clear();
        exercise.muscles.forEach((m) => {
          this.musclesArray.push(this.createMuscleGroup(m));
        });

        this.cdr.markForCheck();
      },
      error: (err) => console.error('Error loading exercise for edit:', err),
    });
  }

  public onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      
      return;
    }

    const payload = this.form.getRawValue() as Omit<Exercise, 'id'>;

    if (this.isEditMode && this.exerciseId) {
      this.exerciseService.updateExercise(this.exerciseId, payload).subscribe({
        next: () => {
          void this.router.navigate(['/exercises', this.exerciseId]);
        },
        error: (err) => console.error('Error updating exercise:', err),
      });
    } else {
      this.exerciseService.addExercise(payload).subscribe({
        next: () => {
          void this.router.navigate(['/exercises']);
        },
        error: (err) => console.error('Error adding exercise:', err),
      });
    }
  }
}