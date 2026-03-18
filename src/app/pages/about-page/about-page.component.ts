import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { MeetNatalieComponent } from '../../components/meet-natalie/meet-natalie.component';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [MeetNatalieComponent],
  template: `<app-meet-natalie [showImage]="true"></app-meet-natalie>`
})
export class AboutPageComponent implements OnInit {
  constructor(
    private title: Title,
    private meta: Meta
  ) {}

  ngOnInit() {
    this.title.setTitle('About Us | Mason\'s Trusted Cleaners Since 2018 | Natalie\'s Scrub Squad');
    this.meta.updateTag({
      name: 'description',
      content: 'Family-owned house cleaning company serving Mason, Ohio since 2018. Thousands of homes cleaned, hundreds of loyal customers. Meet our team!'
    });
  }
}
