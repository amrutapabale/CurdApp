import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-customer-component',
  imports: [FormsModule],
  templateUrl: './customer-component.html',
  styleUrl: './customer-component.css',
  standalone:true
})
export class CustomerComponent {
  cid!:any
  cname!:any
  ccontact!:any
  cemail!:any
  customerlist:Customer[]=[]
  btn_name:string='add customer'

  addCustomer(){
    if(this.btn_name=='add customer'){
      this.customerlist.push({id:this.cid,name:this.cname,contact:this.ccontact,email:this.cemail})
    }
    else if(this.btn_name=='update customer'){
      for(let i=0;i<this.customerlist.length;i++){
      if(this.customerlist[i].id==this.cid){
        this.customerlist[i].name=this.cname
        this.customerlist[i].contact=this.ccontact
        this.customerlist[i].email=this.cemail

        this.btn_name='add customer'
      }
     }
  }
  this.clearFields()
}
deleteCustomer(c:Customer){
  for(let i=0;i<this.customerlist.length;i++){
    if(this.customerlist[i].id==c.id){
      this.customerlist.splice(i,1)
    }
  }
}
clearFields(){
  this.cid=""
  this.cname=""
  this.ccontact=""
  this.cemail=""
}
editCustomer(c:Customer){
  this.cid=c.id
  this.cname=c.name
  this.ccontact=c.contact
  this.cemail=c.email
  this.btn_name='update customer'
}
}
class Customer{
  id?:number
  name?:string
  contact?:number
  email?:string
}
