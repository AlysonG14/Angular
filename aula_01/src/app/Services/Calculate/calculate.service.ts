import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Calculate {
  
  add(x: number, y:number){
    return x + y;
  }
  mult(x: number, y:number){
    return x * y;
  }
}
