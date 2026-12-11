import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { Carousel } from './carousel/carousel';
import { Home } from './home/home';
import { Product } from './product/product';
import { Contact } from './contact/contact';
@Component({
  imports: [Navbar, RouterOutlet, Carousel, Home, Product, Contact],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('ecommerce');
}
