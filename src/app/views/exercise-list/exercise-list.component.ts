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

  protected get exercises(): Exercise[] {
    return this.exerciseService.exercises;
  }

  public onDeleteExercise(id: number): void {
    this.exerciseService.deleteExercise(id);
  }
}
