const emergencias = [
  {
    id: '1',
    titulo: 'Quemaduras',
    icono: '🔥',
    pasos: [
      'Retira a la persona de la fuente de calor.',
      'Enfría la quemadura con agua limpia y fría durante 10-15 minutos.',
      'No apliques hielo, pasta dental ni remedios caseros.',
      'Cubre la zona con un paño limpio, sin apretar.',
      'Si la quemadura es grave o extensa, acude a un centro médico de inmediato.',
    ],
  },
  {
    id: '2',
    titulo: 'Cortes y heridas',
    icono: '🩹',
    pasos: [
      'Lávate las manos antes de atender la herida si es posible.',
      'Presiona la herida con un paño limpio para detener el sangrado.',
      'Limpia la herida con agua limpia.',
      'Cubre con una gasa o venda limpia.',
      'Si el sangrado no para o la herida es profunda, busca atención médica.',
    ],
  },
  {
    id: '3',
    titulo: 'Atragantamiento',
    icono: '🫁',
    pasos: [
      'Pregunta a la persona si se está atragantando.',
      'Si no puede hablar ni toser, colócate detrás de ella.',
      'Realiza compresiones abdominales (maniobra de Heimlich) hacia adentro y arriba.',
      'Repite hasta que expulse el objeto o llegue ayuda médica.',
      'Si la persona pierde el conocimiento, llama a emergencias de inmediato.',
    ],
  },
  {
    id: '4',
    titulo: 'Desmayos',
    icono: '😵',
    pasos: [
      'Recuesta a la persona boca arriba y eleva sus piernas.',
      'Afloja ropa ajustada, como cuellos o cinturones.',
      'Asegúrate de que tenga espacio y buena ventilación.',
      'Si no recupera el conocimiento en 1-2 minutos, llama a emergencias.',
      'No le des de beber ni comer si sigue inconsciente.',
    ],
  },
  {
    id: '5',
    titulo: 'Fracturas',
    icono: '🦴',
    pasos: [
      'No muevas ni intentes acomodar la parte afectada.',
      'Inmoviliza la zona con una tablilla o material rígido si es posible.',
      'Aplica frío (envuelto en tela) para reducir la inflamación.',
      'No apliques presión directa sobre el hueso.',
      'Traslada a la persona a un centro médico lo antes posible.',
    ],
  },
  {
    id: '6',
    titulo: 'Picaduras',
    icono: '🐝',
    pasos: [
      'Retira el aguijón con cuidado si está visible.',
      'Lava la zona con agua y jabón.',
      'Aplica frío para reducir la hinchazón.',
      'Observa si hay signos de reacción alérgica (dificultad para respirar, hinchazón severa).',
      'Si hay reacción alérgica grave, busca atención médica urgente.',
    ],
  },
];

export default emergencias;