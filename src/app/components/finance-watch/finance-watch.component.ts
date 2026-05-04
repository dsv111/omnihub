import { Component, OnInit, OnDestroy } from '@angular/core';

export interface MarketIndex {
  name: string;
  value: string;
  change: string;
  positive: boolean;
}

export interface Portfolio {
  label: string;
  icon: string;
  balance: string;
}

export interface ChartBar {
  height: number; // 0-100
  highlight: boolean;
}

@Component({
  selector: 'app-finance-watch',
  templateUrl: './finance-watch.component.html',
  styleUrls: ['./finance-watch.component.scss'],
})
export class FinanceWatchComponent implements OnInit, OnDestroy {
  indices: MarketIndex[] = [
    { name: 'NIFTY 50', value: '19,674.25', change: '+0.42%', positive: true },
    { name: 'SENSEX', value: '66,160.20', change: '+0.38%', positive: true },
  ];

  portfolios: Portfolio[] = [
    { label: 'MOFSL Balance', icon: 'account_balance_wallet', balance: '₹ --,---.--' },
    { label: 'Groww Investment', icon: 'monitoring', balance: '₹ --,---.--' },
  ];

  chartBars: ChartBar[] = [
    { height: 50, highlight: false },
    { height: 65, highlight: false },
    { height: 75, highlight: true },
    { height: 45, highlight: false },
    { height: 58, highlight: false },
    { height: 85, highlight: true },
    { height: 62, highlight: false },
    { height: 48, highlight: false },
    { height: 100, highlight: true },
    { height: 80, highlight: false },
    { height: 70, highlight: false },
    { height: 55, highlight: false },
  ];

  private intervalId: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    // Simulate subtle live updates
    this.intervalId = setInterval(() => {
      this.indices = this.indices.map((idx) => ({
        ...idx,
        change:
          (Math.random() > 0.3 ? '+' : '-') +
          (Math.random() * 0.6).toFixed(2) +
          '%',
        positive: Math.random() > 0.3,
      }));
    }, 5000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) clearInterval(this.intervalId);
  }
}
