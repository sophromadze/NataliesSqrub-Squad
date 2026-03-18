import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-meet-natalie',
  standalone: true,
  imports: [],
  templateUrl: './meet-natalie.component.html',
  styleUrl: './meet-natalie.component.scss'
})
export class MeetNatalieComponent {
  @Input() showImage = true;
}
