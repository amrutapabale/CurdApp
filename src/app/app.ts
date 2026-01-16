import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductComponent } from './product-component/product-component';
import { CustomerComponent } from './customer-component/customer-component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ProductComponent,CustomerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('CurdApp');
}
