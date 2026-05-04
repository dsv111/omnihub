import { Component } from '@angular/core';

@Component({
  selector: 'app-creative-corner',
  templateUrl: './creative-corner.component.html',
  styleUrls: ['./creative-corner.component.scss'],
})
export class CreativeCornerComponent {
  scriptTitle = 'Excitement Disorder';
  scriptLogline =
    `A neurodivergent protagonist discovers their physiological 'peaks' of
    excitement manifest as brief, controllable temporal shifts, allowing them
    to relive or pause high-stakes moments.`;

  expanded = false;
  archived = false;

  onExpand(): void {
    this.expanded = !this.expanded;
  }

  onArchive(): void {
    this.archived = true;
  }

  onRestore(): void {
    this.archived = false;
  }
}
