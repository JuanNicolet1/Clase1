import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage {
  email: string = '';
  password: string = '';
  showError: boolean = false;

  constructor(private router: Router, private toastController: ToastController) {}

  onLogin() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) => u.email === this.email && u.password === this.password);
    if (user) {
      localStorage.setItem('isLoggedIn', 'true');
      this.router.navigate(['/tabs/tab1']);
    } else {
      this.showError = true;
    }
  }
}
