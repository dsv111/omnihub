import { Component } from '@angular/core';

export interface TechQuestion {
  id: number;
  text: string;
  answer: string;
}

@Component({
  selector: 'app-tech-growth',
  templateUrl: './tech-growth.component.html',
  styleUrls: ['./tech-growth.component.scss'],
})
export class TechGrowthComponent {
  track = 'Java Development Track';
  topicOfDay = 'Core Concepts: JVM, JRE & JDK';

  questions: TechQuestion[] = [
    { id: 1, text: 'What is the difference between JRE and JVM?', answer: '' },
    { id: 2, text: 'Explain the "Write Once, Run Anywhere" principle.', answer: '' },
  ];

  submitted = false;

  onSubmit(): void {
    this.submitted = true;
  }

  resetForm(): void {
    this.questions.forEach((q) => (q.answer = ''));
    this.submitted = false;
  }
}
