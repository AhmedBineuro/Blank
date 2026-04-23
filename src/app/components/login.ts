import { Component} from '@angular/core';
import { Router,RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'login',
  imports: [RouterLink,FormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login{
    constructor(private router:Router){}
    passwordVisible=false;
    model={
        email:'',
        password:''
    };
    togglePasswordVisisbility(){
        this.passwordVisible=!this.passwordVisible;
    }
    onSubmit(form:any){
        console.log("In function");
        if(form.valid)
        {
            console.log("Success");
            console.log(form.value);
            this.router.navigate(["/feed"])
        }
        else console.log("Fail");
    }
}