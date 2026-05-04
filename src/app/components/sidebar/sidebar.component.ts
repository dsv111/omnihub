import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface NavItem {
  label: string;
  icon: string;
  route: string;
  active?: boolean;
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss'],
})
export class SidebarComponent {
  @Input() isOpen = false;
  @Output() close = new EventEmitter<void>();

  navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', route: '#', active: true },
    { label: 'Learning', icon: 'school', route: '#' },
    { label: 'Finance', icon: 'payments', route: '#' },
    { label: 'Film Script', icon: 'movie_filter', route: '#' },
    { label: 'Wellness', icon: 'favorite', route: '#' },
    { label: 'Settings', icon: 'settings', route: '#' },
  ];

  setActive(item: NavItem): void {
    this.navItems.forEach((n) => (n.active = false));
    item.active = true;
  }

  onClose(): void {
    this.close.emit();
  }
}
