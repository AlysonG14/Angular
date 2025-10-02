import { Component } from '@angular/core';
import { HeaderComponent } from '../../Components/header/header.component';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'home',
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

}
