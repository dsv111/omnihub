import { Component, OnInit } from '@angular/core';

interface AlertItem {
  icon: string;
  title: string;
  subtitle: string;
  status: 'action' | 'warning' | 'info';
  badge?: string;
}

@Component({
  selector: 'app-daily-overview',
  templateUrl: './daily-overview.component.html',
  styleUrls: ['./daily-overview.component.scss'],
})
export class DailyOverviewComponent implements OnInit {
  todayDate = '';
  alerts: AlertItem[] = [
    {
      icon: 'schedule',
      title: 'Timesheet Status',
      subtitle: 'Due by EOD today',
      status: 'action',
      badge: 'Pending Submission',
    },
    {
      icon: 'favorite',
      title: 'Wellness Streak',
      subtitle: 'Consistency is key',
      status: 'info',
      badge: 'Recovery Day 16',
    },
  ];

  ngOnInit(): void {
    const now = new Date();
    this.todayDate = now.toLocaleDateString('en-US', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).toUpperCase();
  }
}
