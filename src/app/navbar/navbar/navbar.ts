import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from 'primeng/button';
import { Menubar } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-navbar',
  imports: [Menubar, Button, RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  username = 'Lenzi';

  items: MenuItem[] = [
    { label: 'Dashboard', icon: 'pi pi-home', routerLink: '/' },
    { label: 'Projects', icon: 'pi pi-briefcase', routerLink: '/projects' },
    { label: 'Accounting', icon: 'pi pi-chart-line', routerLink: '/accounting' },
  ];

  isDarkMode = signal(this.detectSystemDark());

  constructor() {
    this.applyDarkMode(this.isDarkMode());
  }

  private detectSystemDark(): boolean {
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  }

  toggleDarkMode() {
    this.isDarkMode.update((v) => !v);
    this.applyDarkMode(this.isDarkMode());
  }

  private applyDarkMode(enabled: boolean) {
    const root = document.documentElement;
    root.classList.toggle('app-dark', enabled); // must match darkModeSelector
  }

  signOut() {
    // TODO: replace with your real signout logic
    console.log('Sign out clicked');
  }
}
