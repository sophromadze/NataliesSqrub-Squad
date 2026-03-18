import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { ServicesComponent } from '../../components/services/services.component';

@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [ServicesComponent],
  template: `<app-services></app-services>`
})
export class ServicesPageComponent implements OnInit {
  constructor(
    private title: Title,
    private meta: Meta
  ) {}

  ngOnInit() {
    this.title.setTitle('House Cleaning Services | Mason, Ohio | Natalie\'s Scrub Squad');
    this.meta.updateTag({
      name: 'description',
      content: 'Complete house cleaning services in Mason, OH: recurring cleaning, deep cleaning, move-in/out cleaning. Free quotes. Call today!'
    });
  }
}
