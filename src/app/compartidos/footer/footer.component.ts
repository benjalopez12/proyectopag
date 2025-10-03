import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  showAlert(event: Event) {
    event.preventDefault(); // Evita comportamiento por defecto
    alert('Este ícono es solo decorativo 😉');
  }
  
}
