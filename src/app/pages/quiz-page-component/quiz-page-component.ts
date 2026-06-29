import { Component, computed, signal } from '@angular/core';

type ValorOpcion = 'A' | 'B' | 'C' | 'D';

interface Opcion {
  valor: ValorOpcion;
  texto: string;
}

interface Pregunta {
  id: number;
  texto: string;
  respuestaCorrecta: ValorOpcion;
  opciones: Opcion[];
}

@Component({
  selector: 'app-quiz-page',
  imports: [],
  templateUrl: './quiz-page-component.html',
  styleUrl: './quiz-page-component.css',
})
export class QuizPageComponent {
  preguntas: Pregunta[] = [
    {
      id: 1,
      texto: '¿Qué pipe se usa para convertir texto a mayúsculas?',
      respuestaCorrecta: 'A',
      opciones: [
        { valor: 'A', texto: 'UpperCasePipe' },
        { valor: 'B', texto: 'LowerCasePipe' },
        { valor: 'C', texto: 'DatePipe' },
        { valor: 'D', texto: 'CurrencyPipe' },
      ],
    },
    {
      id: 2,
      texto: '¿Qué pipe se usa para fechas?',
      respuestaCorrecta: 'C',
      opciones: [
        { valor: 'A', texto: 'TitleCasePipe' },
        { valor: 'B', texto: 'DecimalPipe' },
        { valor: 'C', texto: 'DatePipe' },
        { valor: 'D', texto: 'JsonPipe' },
      ],
    },
  ];

  respuestas = signal<Record<number, ValorOpcion>>({});
  mostrarResultado = signal<boolean>(false);
  mostrarAdvertencia = signal<boolean>(false);

  totalRespondidas = computed(() => Object.keys(this.respuestas()).length);

  totalCorrectas = computed(() => {
    const respuestasUsuario = this.respuestas();

    return this.preguntas.filter(
      (pregunta) => respuestasUsuario[pregunta.id] === pregunta.respuestaCorrecta,
    ).length;
  });

  /**
   * Guarda la respuesta seleccionada por el usuario.
   */
  seleccionarRespuesta(preguntaId: number, respuesta: ValorOpcion): void {
    this.respuestas.update((actuales) => ({
      ...actuales,
      [preguntaId]: respuesta,
    }));

    this.mostrarAdvertencia.set(false);
    this.mostrarResultado.set(false);
  }

  /**
   * Valida si una opción está seleccionada.
   */
  estaSeleccionada(preguntaId: number, respuesta: ValorOpcion): boolean {
    return this.respuestas()[preguntaId] === respuesta;
  }

  /**
   * Calcula la calificación del cuestionario.
   */
  calificar(): void {
    const todasRespondidas = this.totalRespondidas() === this.preguntas.length;

    if (!todasRespondidas) {
      this.mostrarAdvertencia.set(true);
      this.mostrarResultado.set(false);
      return;
    }

    this.mostrarAdvertencia.set(false);
    this.mostrarResultado.set(true);

    console.log(`Respuestas correctas: ${this.totalCorrectas()}/${this.preguntas.length}`);
  }

  /**
   * Limpia las respuestas y reinicia el cuestionario.
   */
  reiniciar(): void {
    this.respuestas.set({});
    this.mostrarResultado.set(false);
    this.mostrarAdvertencia.set(false);
  }
}
