import type { Image } from './image'

export interface Strength {
  name: string
  description: string
}

export interface About {
  title: string
  photo?: Image
  paragraphs: string[]
  strengths: Strength[]
}
