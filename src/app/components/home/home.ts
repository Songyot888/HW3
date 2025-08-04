import { Component, ElementRef, ViewChild } from '@angular/core';
import { Header } from '../header/header';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import movies from '../../assets/data/movies.json';
import preple from '../../assets/data/people.json';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ CommonModule,RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  Movies = movies;
  Preple = preple;
  
  @ViewChild('scrollContainer', { read: ElementRef })
  scrollContainer!: ElementRef;
  constructor(private router: Router) {
    console.log(this.Movies);
  }

  scrollLeft() {
    const el = this.scrollContainer.nativeElement;
    el.scrollBy({ left: -el.clientWidth * 0.8, behavior: 'smooth' });
  }

  scrollRight() {
    const el = this.scrollContainer.nativeElement;
    el.scrollBy({ left: el.clientWidth * 0.8, behavior: 'smooth' });
  }

  // goTomovies(id: string) { 
  //   console.log('Navigate with id=', id);
  //   this.router.navigate(['/movie', id]);
  // }
}
