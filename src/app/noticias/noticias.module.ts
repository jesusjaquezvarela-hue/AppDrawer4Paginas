import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule } from '@nativescript/angular';

import { NoticiasRoutingModule } from './noticias-routing.module';
import { NoticiasListaComponent } from './noticias-lista.component';
import { NoticiaDetalleComponent } from './noticia-detalle.component';

@NgModule({
  imports: [NativeScriptCommonModule, NoticiasRoutingModule],
  declarations: [NoticiasListaComponent, NoticiaDetalleComponent],
  schemas: [NO_ERRORS_SCHEMA],
})
export class NoticiasModule {}