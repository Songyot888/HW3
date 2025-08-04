import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import movies from '../assets/data/movies.json';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import preple from '../assets/data/people.json';
@Component({
  selector: 'app-movies',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './movies.html',
  styleUrls: ['./movies.css'],
})
export class Movies implements OnInit {
  Movies = movies;
  id: string = '';
  selectedMovie: any;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer
  ) {}

  home() {
    this.router.navigate(['/']);
  }

  ngOnInit() {
    this.id = (this.route.snapshot.paramMap.get('id') || '').trim();
    
    for (let index = 0; index < this.Movies.length; index++) {
      if (this.id == this.Movies[index].id) {
        this.selectedMovie = this.Movies[index];
        break;
      }
    }
  }

  private isAllowed(url: string): boolean {
    try {
      const parsed = new URL(url);
      if (parsed.protocol !== 'https:') return false; // ยอมรับเฉพาะ https
      const allowedHosts = [
        'www.youtube.com',
        'youtube.com',
        'www.youtube-nocookie.com',
        'player.vimeo.com',
        // เพิ่มโดเมนอื่นที่เชื่อถือได้ตามความจำเป็น
      ];
      return allowedHosts.some(
        (h) => parsed.hostname === h || parsed.hostname.endsWith('.' + h)
      );
    } catch {
      return false;
    }
  }

  get trustedResourceUrl(): SafeResourceUrl | null {
    const raw: string | undefined =
      this.selectedMovie?.embedUrl || this.selectedMovie?.videoUrl;
    if (!raw) return null;
    if (this.isAllowed(raw)) {
      return this.sanitizer.bypassSecurityTrustResourceUrl(raw);
    } else {
      console.warn('Blocked unsafe resource URL:', raw);
      return null;
    }
  }

  getPersonName(d: string | { name: string }): string {
    return typeof d === 'string' ? d : d.name;
  }
}
