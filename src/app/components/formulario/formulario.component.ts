import { Component, EventEmitter, Output } from '@angular/core';
import { Product } from '../../interfaces/product.interface';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'formulario',
  imports: [FormsModule],
  templateUrl: './formulario.component.html',
  styleUrl: './formulario.component.css'
})
export class FormularioComponent {

  @Output() productCreated: EventEmitter<Product> = new EventEmitter();

  newProduct: Product = {
    name: '', price: 0, amount: 0, category: ''
  }

  onClick() {
    this.productCreated.emit(this.newProduct);
    // Inicializamos de nuevo el producto
    this.newProduct = {
      name: '', price: 0, amount: 0, category: ''
    }
  }

}
