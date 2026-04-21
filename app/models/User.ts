import type { UserType } from '../types/types';

class User implements UserType {
    id : number;
    name: String;
    email: String;

   constructor (id: number , name : String, email : String){
    this.id = id,
    this.email = email ,
    this.name = name
   }

   display(): void {
       
   }

}