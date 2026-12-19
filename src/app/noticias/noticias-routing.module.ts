import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';

import { NoticiasListaComponent } from './noticias-lista.component';
import { NoticiaDetalleComponent } from './noticia-detalle.component';

const routes: Routes = [
  { path: '', component: NoticiasListaComponent },
  { path: 'detalle/:id', component: NoticiaDetalleComponent },
];

@NgModule({
  imports: [NativeScriptRouterModule.forChild(routes)],
  exports: [NativeScriptRouterModule],
})
export class NoticiasRoutingModule {}