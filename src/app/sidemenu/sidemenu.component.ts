import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-sidemenu',
  imports: [],
  templateUrl: './sidemenu.component.html',
  styleUrl: './sidemenu.component.css'
})
export class SidemenuComponent {
  @Output() clickedItem = new EventEmitter<string>();

  clickItem(value: string) {
    this.clickedItem.emit(value);
  }
}