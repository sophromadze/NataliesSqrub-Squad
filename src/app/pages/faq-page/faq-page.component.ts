import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { FaqComponent } from '../../components/faq/faq.component';

@Component({
  selector: 'app-faq-page',
  standalone: true,
  imports: [FaqComponent],
  template: `<app-faq></app-faq>`
})
export class FaqPageComponent implements OnInit {
  constructor(
    private title: Title,
    private meta: Meta
  ) {}

  ngOnInit() {
    this.title.setTitle('FAQ | House Cleaning Questions Answered | Natalie\'s Scrub Squad');
    this.meta.updateTag({
      name: 'description',
      content: 'Frequently asked questions about house cleaning in Mason, Ohio. Service areas, scheduling, products, insurance, and more. Natalie\'s Scrub Squad.'
    });
  }
}
