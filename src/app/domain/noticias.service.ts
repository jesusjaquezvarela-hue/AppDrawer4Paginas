import { Injectable } from '@angular/core';

export interface Noticia {
  id: number;
  titulo: string;
  resumen: string;
}

@Injectable({
  providedIn: 'root',
})
export class NoticiasService {
  private noticias: Noticia[] = [
    { id: 1, titulo: 'hola', resumen: 'Primera noticia de prueba.' },
    { id: 2, titulo: 'hola 2', resumen: 'Segunda noticia de prueba.' },
    { id: 3, titulo: 'hola 3', resumen: 'Tercera noticia de prueba.' },
  ];

  agregar(titulo: string, resumen = 'Sin resumen'): void {
    const id = this.noticias.length + 1;
    this.noticias.push({ id, titulo, resumen });
  }

  buscar(): Noticia[] {
    return this.noticias;
  }

  obtenerPorId(id: number): Noticia | undefined {
    return this.noticias.find((n) => n.id === id);
  }
}