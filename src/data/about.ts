import photo from '../assets/isleni.webp'
import type { About } from '../types/about'

export const about: About = {
  title: 'De diseñar circuitos a construir interfaces',
  photo: {
    src: photo,
    alt: 'Isleni Rodríguez sonriendo, con el mentón apoyado en la mano y una camisa café',
  },
  paragraphs: [
    'Soy ingeniera electrónica. Durante años diseñé y depuré circuitos, donde un error mínimo cambia todo el resultado. Ese hábito de medir, probar y documentar es el que hoy aplico al desarrollo frontend.',
    'Me interesa construir interfaces que funcionen para todas las personas: rápidas, accesibles y fáciles de mantener.',
  ],
  strengths: [
    {
      name: 'Análisis',
      description: 'Descompongo problemas grandes en partes medibles.',
    },
    {
      name: 'Resolución de problemas',
      description: 'Depuro con método, como en un banco de pruebas.',
    },
    {
      name: 'Rigor',
      description: 'Documento decisiones y verifico antes de entregar.',
    },
  ],
}
