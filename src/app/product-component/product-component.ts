import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-component',
  imports: [CommonModule,FormsModule],
  templateUrl: './product-component.html',
  styleUrl: './product-component.css',
})
export class ProductComponent {
  pid!:any;
  pname!:any;
  price!:any;
  productList:Product[]=[];
  btn_name:string='add product'

  addProduct(){
    if(this.btn_name=='add product'){
    this.productList.push({id:this.pid,name:this.pname,price:this.price})
    }
    else if(this.btn_name=='update product'){
      for(let i=0;i<this.productList.length;i++){
        if(this.productList[i].id==this.pid){
          this.productList[i].name=this.pname
          this.productList[i].price=this.price

          this.btn_name='add product'
        }
      }
    }
    this.clearFields()
    }
    deleteProduct(p:Product){
      for(let i=0;i<this.productList.length;i++){
        if(this.productList[i].id==p.id){
        this.productList.splice(i,1)
        }
      }
    }
    clearFields(){
      this.pid=""
      this.pname=""
      this.price=""
    }
    editProduct(p:Product){
      this.pid=p.id
      this.pname=p.name
      this.price=p.price
      this.btn_name='update product'
    }
  }


class Product{
  id?:number;
 name?:string;
  price?:number;
}
