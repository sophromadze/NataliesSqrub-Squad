import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { QuotePageComponent } from './pages/quote-page/quote-page.component';
import { AboutPageComponent } from './pages/about-page/about-page.component';
import { ServicesPageComponent } from './pages/services-page/services-page.component';
import { FaqPageComponent } from './pages/faq-page/faq-page.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutPageComponent },
  { path: 'services', component: ServicesPageComponent },
  { path: 'faq', component: FaqPageComponent },
  { path: 'get-quote', component: QuotePageComponent }
];
