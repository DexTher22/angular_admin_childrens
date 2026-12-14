import { Service } from '@angular/core';
import { of } from 'rxjs';

@Service()
export class ProductService {

    productList= [
        {id:1, name: 'CPU', price: 48000},
        {id:2, name: 'GPU', price: 67000},
        {id:3, name: 'RAM', price: 150000},
        {id:4, name: 'Táp', price: 15000},
        {id:5, name: 'Alaplap', price: 33000},
    ] 
    response = {
        success: true,
        data: this.productList
    }
    findAll() {
        return of(this.response)
    }
}
