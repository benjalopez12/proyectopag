import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { InicioComponent } from "./paginas/inicio/inicio.component";
import { FooterComponent } from "./compartidos/footer/footer.component";
import { NavComponent } from './compartidos/nav/nav.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavComponent,FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'proyecto';
}
