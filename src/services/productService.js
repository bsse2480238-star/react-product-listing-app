const PRODUCTS_URL = 'https://dummyjson.com/products'

export async function getProducts() {
  const response = await fetch(PRODUCTS_URL)

  if (!response.ok) {
    throw new Error('Failed to load products.')
  }

  return response.json()
}
