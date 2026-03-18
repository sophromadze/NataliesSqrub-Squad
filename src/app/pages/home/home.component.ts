import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { HeroComponent } from '../../components/hero/hero.component';
import { MeetNatalieComponent } from '../../components/meet-natalie/meet-natalie.component';
import { ServicesComponent } from '../../components/services/services.component';
import { LocationComponent } from '../../components/location/location.component';
import { AboutComponent } from '../../components/about/about.component';
import { TestimonialsComponent } from '../../components/testimonials/testimonials.component';
import { CtaComponent } from '../../components/cta/cta.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    MeetNatalieComponent,
    ServicesComponent,
    LocationComponent,
    AboutComponent,
    TestimonialsComponent,
    CtaComponent
  ],
  template: `
    <app-hero></app-hero>
    <app-meet-natalie [showImage]="false"></app-meet-natalie>
    <app-services></app-services>
    <app-location></app-location>
    <app-about></app-about>
    <app-testimonials></app-testimonials>
    <app-cta variant="cleaner"></app-cta>
  `
})
export class HomeComponent implements OnInit {
  constructor(
    private title: Title,
    private meta: Meta
  ) {}

  ngOnInit() {
    this.title.setTitle('Professional House Cleaning Services Mason, Ohio | Natalie\'s Scrub Squad');
    this.meta.updateTag({
      name: 'description',
      content: 'Trusted house cleaning services in Mason, Ohio since 2018. Thousands of happy customers. Book your cleaning today! Serving Mason and surrounding areas.'
    });
  }
}
