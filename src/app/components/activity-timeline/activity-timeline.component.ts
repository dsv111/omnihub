import { Component } from '@angular/core';

export interface TimelineEvent {
  time: string;
  title: string;
  icon: string;
  status: 'done' | 'in-progress' | 'pending';
}

@Component({
  selector: 'app-activity-timeline',
  templateUrl: './activity-timeline.component.html',
  styleUrls: ['./activity-timeline.component.scss'],
})
export class ActivityTimelineComponent {
  events: TimelineEvent[] = [
    {
      time: '09:00 AM',
      title: 'Java core review completed',
      icon: 'check',
      status: 'done',
    },
    {
      time: '11:30 AM',
      title: 'Script concept iteration',
      icon: 'edit',
      status: 'in-progress',
    },
    {
      time: '04:00 PM',
      title: 'Finance ledger update',
      icon: 'schedule',
      status: 'pending',
    },
  ];
}
