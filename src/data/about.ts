import photo from '../assets/isleni.webp'
import type { About } from '../types/about'

export const about: About = {
  title: 'De diseñar circuitos a construir interfaces',
  photo: {
    src: photo,
    alt: 'Isleni Rodríguez sonriendo, con el mentón apoyado en la mano y una camisa café',
  },
  paragraphs: [
    'Ingeniera electrónica con conocimientos en automatización e instrumentación, que complemento con el manejo de bases de datos y herramientas de software. Trabajo de forma organizada y comprometida, cuidando la calidad de lo que hago y buscando cómo hacerlo más eficiente, lo que me lleva a aprender continuamente y a mantenerme al día con nuevas tecnologías.',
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
