# Lista de la compra

![alt text](<CleanShot 2025-03-24 at 14.35.19.png>)

## Configuración previa

### Instalar Bootstrap

```bash
npm install bootstrap
````

**angular.json**
```json
styles: [
    "node_modules/bootstrap/dist/css/bootstrap.min.css",
    "src/styles.css"
]
```

### Creación Interface Product

```ts
export interface Product{
    name: string;
    price: number;
    amount: number;
    category: string;
}
```

## Componente Formulario

- **OBJETIVO**: Mostrar el HTML completo con todos los campos del producto. Cuando pulse el botón enviar, EMITIR hacia el padre los datos del nuevo producto.

```html
<!-- app.component.html -->
<formulario (productCreated)="onProductCreated($event)"></formulario>
```

1. Crear el componente. Modificación del **selector**
2. Maquetar el componente (SIN FORM)
3. Usando **ngModel** asociamos los campos del formulario con una propiedad del TS
4. Creación del @Output (productCreated). ¿Qué tipo de dato emite?
5. Cuando pulse el botón, emitimos el nuevo producto hacia el padre

## Componente DetalleProducto

- **OBJETIVO**: Muestra el HTML que representa UN ÚNICO producto

```html
<!-- app.component.html -->
<product-card [product]="{ name: 'Pan', price: 2, amount: 2, category: 'panaderia'}"></product-card>
<product-card [product]="{ name: 'Merluza', price: 13, amount: 15, category: 'pescaderia'}"></product-card>
```

1. Creación del componente. Modificación del **selector**
2. Creación del **@Input()** (product) que recibirá la información del producto a mostrar
3. Maquetación del componente

## Componente ListaProductos

- OBJETIVO: Recibe un array con productos y los muestra

```html
<product-list [products]="[{ name: 'Pan', price: 2, amount: 2, category: 'panaderia'}, { name: 'Merluza', price: 13, amount: 15, category: 'pescaderia'}]"></product-list>
```

- Creación del componente. Modificación del selector
- Creación del @Input products. Es un array de productos
- Maquetación del componente