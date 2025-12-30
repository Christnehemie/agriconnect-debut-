import { Component, EventEmitter,Output } from '@angular/core';

@Component({
  selector: 'app-formconnect',
  templateUrl: './formconnect.component.html',
  styleUrl: './formconnect.component.css'
})
export class FormconnectComponent {


  

  @Output() close = new EventEmitter<void>();

  isClosing = false;

  closeForm() {
    this.isClosing = true;

    // Attend que l’animation soit terminée (300ms) avant d'émettre "close"
    setTimeout(() => {
      this.close.emit();
    }, 300); // doit correspondre à la durée de l’animation CSS
  }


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

}
