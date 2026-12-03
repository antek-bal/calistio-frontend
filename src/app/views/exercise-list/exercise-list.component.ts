import { Component, inject } from '@angular/core';
import { ExerciseService } from '../../services/exercise.service';
import { Exercise } from '../../interfaces/exercise';
import { ExerciseCardComponent } from '../../components/exercise-card/exercise-card.component';

@Component({
  selector: 'app-exercise-list',
  imports: [ExerciseCardComponent],
  templateUrl: './exercise-list.component.html',
  styleUrl: './exercise-list.component.scss',
})
export class ExerciseListComponent {
  private exerciseService = inject(ExerciseService);

  public exercises: Exercise[] = [];

  ngOnInit(): void {
    this.loadExercises();
  }

  public loadExercises(): void {
    this.exerciseService.getExercises().subscribe({
      next: (data) => {
        this.exercises = data;
      },
      error: (err) => {
        console.error('Error while retrieving data: ', err);
      }
    });
  }

  public onDeleteExercise(id: string): void {
    this.exerciseService.deleteExercise(id).subscribe({
      next: () => {
        this.loadExercises();
      },
      error: (err) => {
        console.error('Error while deleting data: ', err);
      }
    });
  }
}
