export interface Product {
  id: string
  title: string
  shortDescription: string
  fullDescription: string
  price: number
  priority: 'low' | 'medium' | 'high'
  imageUrl: string
  createdAt: string
  updatedAt?: string
}

export interface User {
  id: string
  name: string
  email: string
  image?: string
}
