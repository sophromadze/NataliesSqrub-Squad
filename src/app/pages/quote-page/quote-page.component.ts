import { Component, OnInit } from '@angular/core';
import { Title, Meta } from '@angular/platform-browser';
import { QuoteFormComponent } from '../../components/quote-form/quote-form.component';

@Component({
  selector: 'app-quote-page',
  standalone: true,
  imports: [QuoteFormComponent],
  template: `
    <app-quote-form></app-quote-form>
  `
})
export class QuotePageComponent implements OnInit {
  constructor(
    private title: Title,
    private meta: Meta
  ) {}

  ngOnInit() {
    this.title.setTitle('Contact Us | Book House Cleaning in Mason, Ohio | Free Quote');
    this.meta.updateTag({
      name: 'description',
      content: 'Get your free house cleaning quote! Serving Mason and surrounding areas. Call or book online for professional cleaning services.'
    });
  }
}
