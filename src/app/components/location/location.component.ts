import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-location',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './location.component.html',
  styleUrl: './location.component.scss'
})
export class LocationComponent {}
