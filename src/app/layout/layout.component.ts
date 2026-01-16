import { Component } from '@angular/core';
import { SidemenuComponent } from "../sidemenu/sidemenu.component";
import { FooterComponent } from "../footer/footer.component";
import { HeaderComponent } from "../header/header.component";
import { HomeComponent } from "../home/home.component";
import { ServicesComponent } from "../services/services.component";
import { ProductsComponent } from "../products/products.component";
import { ContactComponent } from "../contact/contact.component";

@Component({
  selector: 'app-layout',
  imports: [SidemenuComponent, FooterComponent, HeaderComponent, HomeComponent, ServicesComponent, ProductsComponent, ContactComponent],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  selectedMenu = 'home';

  onMenuChange(value: string) {
    this.selectedMenu = value;
  }
}
