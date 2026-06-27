import { Body, Controller, Get, Header, Post } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private productService: ProductsService) {}

  @Get()
  @Header('Content-Type', 'application/json')
  getProducts() {
    return this.productService.getProducts();
  }

  @Post()
  addProducts(
    @Body('title') pTitle: string,
    @Body('description') pDescription: string,
    @Body('price') pPrice: number,
  ) {
    //fucntionality to stored the products
    const returnId = this.productService.inserProdcut(
      pTitle,
      pDescription,
      pPrice,
    );
    return { id: returnId };
  }
}
