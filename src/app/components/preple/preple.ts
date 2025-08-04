import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import preple from '../../assets/data/people.json';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-preple',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './preple.html',
  styleUrls: ['./preple.css'],
})
export class Preple implements OnInit {
  Preple = preple;
  id: string = '';
  selectedPerson: any = null;

  constructor(private router: Router, private route: ActivatedRoute) {}

  home() {
    this.router.navigate(['/']);
  }

  private normalize(input: string): string {
    return input.trim().toLowerCase();
  }

  ngOnInit() {
    this.id = (this.route.snapshot.paramMap.get('id') || '').trim();

    if (this.id) {
      const target = this.normalize(this.id);

      // หาโดยตรงจาก id หรือ slug (ถ้ามี) โดยไม่สนพิมพ์ใหญ่/เล็ก
      this.selectedPerson =
        this.Preple.find((p: any) => {
          const pid = (p.id || '').toString();
          const slug = (p.slug || '').toString();
          return (
            this.normalize(pid) === target ||
            (slug && this.normalize(slug) === target)
          );
        }) || null;

      if (!this.selectedPerson) {
        console.warn('ไม่พบ person ด้วย id/slug:', this.id);
        console.log(
          'รายการ id/slug ที่มีใน people.json:',
          this.Preple.map((p: any) => ({
            id: p.id,
            slug: p.slug || null,
            name: p.name || null,
          }))
        );
      }
    }
  }
}
