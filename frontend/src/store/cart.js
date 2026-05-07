import { defineStore } from 'pinia'
import { useProductStore } from './product'

export const useCartStore = defineStore('cart', {
  state: () => ({
    cart: []
  }),

  actions: {
    addToCart(product) {
      const productStore = useProductStore()

      const storeProduct = productStore.products.find(p => p.id === product.id)

  
      if (!storeProduct || storeProduct.availableQty <= 0) return

      const existing = this.cart.find(p => p.id === product.id)

      if (existing) {
        existing.quantity++
      } else {
        this.cart.push({ ...product, quantity: 1 })
      }

      productStore.increaseStock(product.id, -1) 
    },

    increase(id) {
      const productStore = useProductStore()

      const storeProduct = productStore.products.find(p => p.id === id)

   
      if (!storeProduct || storeProduct.availableQty <= 0) return

      const item = this.cart.find(p => p.id === id)

      item.quantity++
      productStore.increaseStock(id, -1) 
    },

    decrease(id) {
      const productStore = useProductStore()
      const item = this.cart.find(p => p.id === id)

      if (item.quantity > 1) {
        item.quantity--
        productStore.increaseStock(id, 1) 
      } else {
        productStore.increaseStock(id, 1) 
        this.cart = this.cart.filter(p => p.id !== id)
      }
    },

    clearCart() {
      const productStore = useProductStore()

      this.cart.forEach(item => {
        productStore.increaseStock(item.id, item.quantity)
      })

      this.cart = []
    }
  },

  getters: {
    totalPrice: (state) =>
      state.cart.reduce((total, item) =>
        total + item.price * item.quantity, 0),

    totalItems: (state) =>
      state.cart.reduce((total, item) =>
        total + item.quantity, 0)
  },

  persist: true
})