import { Component, OnInit } from '@angular/core'
import { RadSideDrawer } from 'nativescript-ui-sidedrawer'
import { Application } from '@nativescript/core'
import { NoticiasService, Noticia } from "../domain/noticias.service";

@Component({
  standalone: false,
  selector: 'Search',
  templateUrl: './search.component.html',
  // providers: [NoticiasService]
})
export class SearchComponent implements OnInit {
  noticiasLista: Noticia[] = [];

  constructor(private noticias: NoticiasService) {
    // Use the component constructor to inject providers.
  }

  ngOnInit(): void {
   this.noticias.agregar("hola");
   this.noticias.agregar("hola 2");
   this.noticias.agregar("hola 3");

   this.noticiasLista = this.noticias.buscar();
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView()
    sideDrawer.showDrawer()
  }
}
