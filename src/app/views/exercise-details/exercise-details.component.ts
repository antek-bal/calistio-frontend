import { Component, inject } from '@angular/core';
import { ExerciseService } from '../../services/exercise.service';
import { Exercise } from '../../interfaces/exercise';
import { ButtonComponent } from '../../components/button/button.component';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-exercise-details',
  imports: [ButtonComponent, RouterLink],
  templateUrl: './exercise-details.component.html',
  styleUrl: './exercise-details.component.scss',
})
export class ExerciseDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private exerciseService = inject(ExerciseService);

  protected exercise?: Exercise;

  public ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.exercise = this.exerciseService.getExerciseById(id);
  }
}
