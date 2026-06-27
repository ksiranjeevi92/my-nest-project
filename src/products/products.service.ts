import { Injectable } from '@nestjs/common';
import { Product } from './products.models';

@Injectable()
export class ProductsService {
  private product: Product[] = [];

  inserProdcut(title: string, desc: string, price: number) {
    const id = new Date().toString();
    const newProduct = new Product(id, title, desc, price);
    this.product.push(newProduct);
    return id;
  }

  getProducts() {
    return [...this.product];
  }
}
