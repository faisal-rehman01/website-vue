<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">
    
    <div class="bg-white p-8 rounded-xl shadow-md text-center w-96">
      
      <h1 class="text-3xl font-bold text-green-600 mb-4">
       Thank You!
      </h1>

      <p class="text-gray-600 mb-6">
        Your order has been placed successfully.
      </p>

      <button
        @click="handleContinueShopping"
        class="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 mb-3"
      >
        Continue Shopping
      </button>

      <router-link
        to="/"
        class="block text-blue-600 hover:underline"
      >
        Go to Home
      </router-link>

    </div>

  </div>
</template>

<script setup>
import { onMounted } from "vue"
import { useCartStore } from "../store/cart"
import { useRouter } from "vue-router"

const cartStore = useCartStore()
const router = useRouter()


onMounted(() => {
  const user = localStorage.getItem("user")

  if (!user) {
    alert("Please login first to access this page")
    router.push("/login")
  }
})


const handleContinueShopping = () => {
  cartStore.clearCart()
  router.push("/")
}
</script>