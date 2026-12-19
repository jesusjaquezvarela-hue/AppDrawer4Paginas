import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Application, isAndroid } from '@nativescript/core';
import { RadSideDrawer } from 'nativescript-ui-sidedrawer';
import { Noticia, NoticiasService } from '../domain/noticias.service';

@Component({
  standalone: false,
  selector: 'NoticiasLista',
  templateUrl: './noticias-lista.component.html',
  styleUrls: ['./noticias-lista.component.android.scss', './noticias-lista.component.ios.scss'],
})
export class NoticiasListaComponent implements OnInit {
  noticiasLista: Noticia[] = [];
  etiquetaPlataforma = 'Otra plataforma';

  constructor(
    private noticiasService: NoticiasService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    if (isAndroid) {
      this.etiquetaPlataforma = 'Modo Android activo';
    }
    this.noticiasLista = this.noticiasService.buscar();
  }

  irADetalle(id: number): void {
    this.routerExtensions.navigate(['/noticias/detalle', id]);
  }

  onDrawerButtonTap(): void {
    const sideDrawer = <RadSideDrawer>Application.getRootView();
    sideDrawer.showDrawer();
  }
}