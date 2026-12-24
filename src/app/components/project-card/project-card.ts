import { Component, input, output } from '@angular/core';
import { Project } from '../../sections/projects/projects';

@Component({
  imports: [],
  selector: 'app-project-card',
  styleUrl: './project-card.css',
  templateUrl: './project-card.html',
})
export class ProjectCard {
  project = input.required<Project>();
  isSelected = input<boolean>(false);
  selected = output<Project>();

  onSelect() {
    this.selected.emit(this.project());
  }
}
