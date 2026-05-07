import { defineStore } from 'pinia'

export const useProductStore = defineStore('product', {
  state: () => ({
    products: [],
    loaded: false
  }),

  actions: {
    async fetchProducts() {
      if (this.loaded) return

      try {
        const res = await fetch('https://fakestoreapi.com/products')
        const data = await res.json()

        this.products = data.map(p => ({
          ...p,
          availableQty: 5
        }))

        this.loaded = true
      } catch (err) {
        alert('API Failed')
      }
    },


    increaseStock(id, qty = 1) {
      const product = this.products.find(p => p.id === id)
      if (product) {
        product.availableQty += qty
      }
    }
  },

  persist: true
})