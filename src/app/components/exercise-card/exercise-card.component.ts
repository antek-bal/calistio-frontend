import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Exercise } from '../../interfaces/exercise';
import { ButtonComponent } from '../button/button.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-exercise-card',
  imports: [ButtonComponent, RouterLink],
  templateUrl: './exercise-card.component.html',
  styleUrl: './exercise-card.component.scss',
})
export class ExerciseCardComponent {
  @Input({ required: true }) public exercise!: Exercise;
  @Output() public deleted = new EventEmitter<string>();

  public delete(): void {
    this.deleted.emit(this.exercise.id);
  }
}
