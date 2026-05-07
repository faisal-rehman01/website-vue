<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">

    <div class="bg-white p-8 rounded-xl shadow-md w-96">

      <h1 class="text-2xl font-bold mb-6 text-center">
        Login
      </h1>

      
      <p v-if="error" class="text-red-500 text-sm mb-3">
        {{ error }}
      </p>

      
      <input
        v-model="email"
        type="email"
        placeholder="Email"
        class="w-full p-3 border rounded-lg mb-3"
      />

      
      <input
        v-model="password"
        type="password"
        placeholder="Password"
        class="w-full p-3 border rounded-lg mb-5"
      />

      
      <button
        @click="handleLogin"
        class="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600"
      >
        Login
      </button>

      <div class="text-center my-4 text-gray-400">
        OR
      </div>

     
      <router-link
        to="/signup"
        class="block w-full text-center px-4 py-3 border border-blue-500 text-blue-600 rounded-lg hover:bg-blue-50 transition"
      >
        Create New Account
      </router-link>

    </div>

  </div>
</template>

<script setup>
import { ref } from "vue"
import axios from "axios"
import { useRouter, useRoute } from "vue-router"

const router = useRouter()
const route = useRoute()

const email = ref("")
const password = ref("")
const error = ref("")

const handleLogin = async () => {
  error.value = ""

 
  if (!email.value || !password.value) {
    error.value = "Email aur password required hain"
    return
  }

  try {
    const res = await axios.post(
      "http://localhost:3000/api/auth/login",
      {
        email: email.value,
        password: password.value
      }
    )

    console.log("Login Response:", res.data)

    alert(res.data.message || "Login successful 🎉")

    
    localStorage.setItem("user", JSON.stringify(res.data.user))

    
    const redirect = route.query.redirect || "/"
    router.push(redirect)

    
    email.value = ""
    password.value = ""

  } catch (err) {
    console.log(err)

    error.value =
      err.response?.data?.message ||
      "Server error / login failed ❌"
  }
}
</script>