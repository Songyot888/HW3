import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  imports: [MatButtonModule, MatMenuModule, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  menuOpen = false;

toggleMenu() {
  this.menuOpen = !this.menuOpen;
}

  goTo(page: string) {
    console.log('ไปยังหน้า:', page);
    this.menuOpen= false;
  }
}
