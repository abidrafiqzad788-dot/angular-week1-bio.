import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent {
  @Input() activePage: string = 'home';
  @Output() navEvent = new EventEmitter<string>();

  navigate(pageName: string): void {
    this.navEvent.emit(pageName);
  }
}
