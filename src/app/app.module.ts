import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { HeaderComponent } from './components/header/header.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { DailyOverviewComponent } from './components/daily-overview/daily-overview.component';
import { EnglishMasteryComponent } from './components/english-mastery/english-mastery.component';
import { TechGrowthComponent } from './components/tech-growth/tech-growth.component';
import { CreativeCornerComponent } from './components/creative-corner/creative-corner.component';
import { FinanceWatchComponent } from './components/finance-watch/finance-watch.component';
import { ActivityTimelineComponent } from './components/activity-timeline/activity-timeline.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    SidebarComponent,
    DashboardComponent,
    DailyOverviewComponent,
    EnglishMasteryComponent,
    TechGrowthComponent,
    CreativeCornerComponent,
    FinanceWatchComponent,
    ActivityTimelineComponent,
  ],
  imports: [BrowserModule, CommonModule, FormsModule],
  bootstrap: [AppComponent],
})
export class AppModule {}
