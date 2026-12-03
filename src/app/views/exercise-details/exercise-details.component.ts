import { Component, inject } from '@angular/core';
import { ExerciseService } from '../../services/exercise.service';
import { Exercise } from '../../interfaces/exercise';
import { ButtonComponent } from '../../components/button/button.component';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { catchError, map, Observable, of, switchMap } from 'rxjs';

@Component({
  selector: 'app-exercise-details',
  imports: [ButtonComponent, RouterLink, AsyncPipe],
  templateUrl: './exercise-details.component.html',
  styleUrl: './exercise-details.component.scss',
})
export class ExerciseDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private exerciseService = inject(ExerciseService);

  protected exercise$: Observable<Exercise | null> = this.route.paramMap.pipe(
    map((params) => params.get('id')),
    switchMap((id) => {
      if (!id) {
        return of(null);
      }
      
return this.exerciseService.getExerciseById(id).pipe(
        catchError((err) => {
          console.error('Error while retrieving exercise details: ', err);
          
return of(null);
        })
      );
    })
  );

  public onDelete(id: string): void {
    this.exerciseService.deleteExercise(id).subscribe({
      next: () => void this.router.navigate(['/exercises']),
      error: (err) => console.error('Error while deleting exercise:', err),
    });
  }
}
