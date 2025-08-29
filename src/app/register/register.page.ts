import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
})
export class RegisterPage {
  email: string = '';
  password: string = '';
  showError: boolean = false;
  errorMessage: string = '';

  constructor(private router: Router, private toastController: ToastController) {}

  onRegister() {
    if (!this.email || !this.password) {
      this.errorMessage = 'Por favor, completa todos los campos';
      this.showError = true;
      return;
    }

    // Validar formato de correo (simple)
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email)) {
      this.errorMessage = 'Por favor, ingresa un correo válido';
      this.showError = true;
      return;
    }

    // Obtener usuarios de localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Verificar si el correo ya existe
    if (users.some((user: any) => user.email === this.email)) {
      this.errorMessage = 'El correo ya está registrado';
      this.showError = true;
      return;
    }

    // Guardar nuevo usuario
    users.push({ email: this.email, password: this.password });
    localStorage.setItem('users', JSON.stringify(users));

    // Mostrar mensaje de éxito y redirigir
    this.presentToast('Registro exitoso. Por favor, inicia sesión.');
    this.router.navigate(['/login']);
  }

  async presentToast(message: string) {
    const toast = await this.toastController.create({
      message,
      duration: 2000
    });
    toast.present();
  }
}