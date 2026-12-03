import { Component, inject, OnInit } from '@angular/core';
import { ExerciseService } from '../../services/exercise.service';
import { Exercise } from '../../interfaces/exercise';
import { ExerciseCardComponent } from '../../components/exercise-card/exercise-card.component';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-exercise-list',
  imports: [ExerciseCardComponent, AsyncPipe],
  templateUrl: './exercise-list.component.html',
  styleUrl: './exercise-list.component.scss',
})
export class ExerciseListComponent implements OnInit {
  private exerciseService = inject(ExerciseService);

  public exercises$!: Observable<Exercise[]>;

  ngOnInit(): void {
    this.loadExercises();
  }

  public loadExercises(): void {
    this.exercises$ = this.exerciseService.getExercises();
  }

  public onDeleteExercise(id: string): void {
    this.exerciseService.deleteExercise(id).subscribe({
      next: () => this.loadExercises(),
      error: (err) => console.error('Error while deleting data: ', err)
    });
  }
}
