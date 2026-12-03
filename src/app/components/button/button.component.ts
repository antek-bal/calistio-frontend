import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
})
export class ButtonComponent {
  @Input() public text = '';
  @Output() public clicked = new EventEmitter<void>();

  public handleClick(): void {
    this.clicked.emit();
  }
}
