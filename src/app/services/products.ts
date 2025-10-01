import { Injectable } from '@angular/core';

export interface Product {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
}

@Injectable({
  providedIn: 'root'
})
export class Products {
  private products: Product[] = [
    {
      id: 1,
      nombre: 'AirPods Pro',
      descripcion: 'Auriculares inalámbricos con cancelación de ruido activa y sonido de alta calidad.',
      precio: 121,
      imagen: '/img/airpods.jpg'
    },
    {
      id: 2,
      nombre: 'Zapatos Deportivos Nike',
      descripcion: 'Calzado deportivo premium para correr y entrenar con tecnología Air.',
      precio: 122,
      imagen: '/img/zapatos.jpg'
    },
    {
      id: 3,
      nombre: 'Bocina Bluetooth JBL',
      descripcion: 'Altavoz portátil resistente al agua con 12 horas de reproducción.',
      precio: 1213,
      imagen: '/img/bocina.jpg'
    },
    {
      id: 4,
      nombre: 'AirPods Pro',
      descripcion: 'Auriculares inalámbricos con cancelación de ruido activa y sonido de alta calidad.',
      precio: 1231,
      imagen: '/img/auriculares-audio-para-escuchar.jpg'
    }
  ];

  constructor() {}

  getProducts(): Product[] {
    return this.products;
  }
}
