import type { Image } from './image'

export interface Project {
  title: string
  category: string
  problem: string
  image?: Image
  technologies: string[]
  repoUrl: string
  demoUrl: string
}
