
import { Component, EventEmitter, Output } from '@angular/core';


@Component({
  selector: 'app-formsignup',
  templateUrl: './formsignup.component.html',
  styleUrl: './formsignup.component.css',
   
})


export class FormsignupComponent {

  public gete():void{
    alert("fhf");
  }


   prenom: string = '';

  @Output() close = new EventEmitter<void>();

  isClosing = false;

  closeForm() {
    this.isClosing = true;

    // Attend que l’animation soit terminée (300ms) avant d'émettre "close"
    setTimeout(() => {
      this.close.emit();
    }, 300); // doit correspondre à la durée de l’animation CSS
  }



  // other functio

public viewpass() : void{

    const mdpc = document.querySelector("#mdpc") as HTMLInputElement;
  const mdpctype =  mdpc.type;
  const mdpi = document.querySelector("#lockfa") as HTMLInputElement;  
    if (  mdpctype === "password") {
      mdpc.type  = "text";
      mdpi.classList.remove("fa-eye-slash");
      mdpi.classList.add("fa-eye");
    }else{
          mdpc.type  = "password";
      mdpi.classList.remove("fa-eye");
      mdpi.classList.add("fa-eye-slash");
    }
  }
 categorie : string = '';
 
}
