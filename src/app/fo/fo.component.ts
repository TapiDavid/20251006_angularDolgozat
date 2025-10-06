import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-fo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './fo.component.html',
  styleUrl: './fo.component.css'
})
export class FoComponent {
  orszagok = [
    {name: "Magyarország", capital: "Budapest", pop: "9.781.559"},
    {name: "Lengyelország", capital: "Varsó", pop: "38.170.712"},
    {name: "Málta", capital: "Valletta", pop: "430.835"},
    {name: "Norvégia", capital: "Oslo", pop: "5.305.383"},
    {name: "Szerbia", capital: "Belgrád", pop: "7.058.322"}
  ]
}
