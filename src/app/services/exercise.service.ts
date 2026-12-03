import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Exercise } from '../interfaces/exercise';

@Injectable({
  providedIn: 'root',
})
export class ExerciseService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:3000/exercises';

  public getExercises(): Observable<Exercise[]> {
    return this.http.get<Exercise[]>(this.apiUrl);
  }

  public getExerciseById(id: string): Observable<Exercise> {
    return this.http.get<Exercise>(`${this.apiUrl}/${id}`);
  }

  public deleteExercise(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  public addExercise(exercise: Omit<Exercise, 'id'>): Observable<Exercise> {
    return this.http.post<Exercise>(this.apiUrl, exercise);
  }

  public updateExercise(id: string, exercise: Omit<Exercise, 'id'>): Observable<Exercise> {
    return this.http.put<Exercise>(`${this.apiUrl}/${id}`, { id, ...exercise });
  }
}