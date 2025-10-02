import { Calculate } from './Services/Calculate/calculate.service';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./Components/header/header.component";

@Component({
  selector: 'banana',
  imports: [RouterOutlet, HeaderComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = signal('aula_01');
  nome = signal('Alyson'); // Variável para armazenar dentro do componente do HTML
  nomeEmLetraMinuscula = computed(() => this.nome() + ' Esse é o meu nome!');
  img = "https://as1.ftcdn.net/v2/jpg/02/62/21/62/1000_F_262216266_qcQ6pL6r3nodMeUVRN3LC9ORSjvrng5U.jpg"
  disabled = false;
  toDos = ['Wake up', 'Breakfast', 'Leave house']
  calculateService = inject(Calculate)

  constructor(){
    //console.log(this.nomeEmLetraMinuscula())
    this.nome.set('Gabriel'); // Set -> Mudar o valor
    //console.log(this.nomeEmLetraMinuscula())
    this.nome.update((nomeAntigo) => nomeAntigo.toUpperCase()) // Update -> Atualiza o estado do valor
    //console.log(this.nomeEmLetraMinuscula())
  }

  sayHello(e: Event){
    e.preventDefault()
    console.log('Hi')
    this.disabled = !this.disabled;
    console.log(this.calculateService.add(3, 5))
    console.log(this.calculateService.mult(8, 2))
  }
}
