import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Noticia, NoticiasService } from '../domain/noticias.service';

@Component({
  standalone: false,
  selector: 'NoticiaDetalle',
  templateUrl: './noticia-detalle.component.html',
})
export class NoticiaDetalleComponent implements OnInit {
  noticia?: Noticia;

  constructor(
    private route: ActivatedRoute,
    private noticiasService: NoticiasService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.noticia = this.noticiasService.obtenerPorId(id);
  }
}