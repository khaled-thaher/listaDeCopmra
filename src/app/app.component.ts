import { Component } from '@angular/core';
import { FormularioComponent } from "./components/formulario/formulario.component";
import { Product } from './interfaces/product.interface';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { ProductListComponent } from "./components/product-list/product-list.component";

@Component({
  selector: 'app-root',
  imports: [FormularioComponent, ProductCardComponent, ProductListComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

  arrProducts: Product[] = [];

  onProductCreated($event: Product) {
    this.arrProducts.push($event);
  }

}
