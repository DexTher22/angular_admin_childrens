import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  imports: [RouterOutlet, RouterLink],
  selector: 'app-admin',
  styleUrl: './admin.component.css',
  templateUrl: './admin.component.html',
})
export class AdminComponent {}
