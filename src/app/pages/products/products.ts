import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

interface Producto {
  nombre: string;
  descripcion: string;
  imagen: string;
}

@Component({
  selector: 'app-products',
  imports: [RouterModule, CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products {
  productos: Producto[] = [
    {
      nombre: 'AirPods Pro',
      descripcion: 'Auriculares inalámbricos con cancelación de ruido activa y sonido de alta calidad.',
      imagen: '/img/airpods.jpg'
    },
    {
      nombre: 'Zapatos Deportivos Nike',
      descripcion: 'Calzado deportivo premium para correr y entrenar con tecnología Air.',
      imagen: '/img/zapatos.jpg'
    },
    {
      nombre: 'Bocina Bluetooth JBL',
      descripcion: 'Altavoz portátil resistente al agua con 12 horas de reproducción.',
      imagen: '/img/bocina.jpg'
    },
    {
       nombre: 'AirPods Pro',
      descripcion: 'Auriculares inalámbricos con cancelación de ruido activa y sonido de alta calidad.',
      imagen: '/img/auriculares-audio-para-escuchar.jpg'
    }
  ];
}