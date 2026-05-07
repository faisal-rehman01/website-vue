<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100">

    <div class="bg-white p-8 rounded-xl shadow-md w-96">

      <h1 class="text-2xl font-bold mb-6 text-center">Sign Up</h1>

      
      <input
        v-model="name"
        type="text"
        placeholder="Name"
        class="w-full p-3 border rounded-lg mb-3"
      />

     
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
        class="w-full p-3 border rounded-lg mb-3"
      />

      
      <p v-if="error" class="text-red-500 text-sm mb-3">
        {{ error }}
      </p>

      
      <button
        @click="handleSignup"
        class="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 mb-4"
      >
        Create Account
      </button>

      <div class="text-center my-4 text-gray-400">OR</div>

     
      <a
        href="https://accounts.google.com/"
        target="_blank"
        class="w-full flex items-center justify-center gap-2 border border-gray-300 py-3 rounded-lg hover:bg-gray-50 transition"
      >
        <span class="font-medium text-gray-700">
          Continue with Google
        </span>
      </a>

    </div>
  </div>
</template>

<script setup>
import { ref } from "vue"
import axios from "axios"

const name = ref("")
const email = ref("")
const password = ref("")
const error = ref("")

const handleSignup = async () => {
  error.value = ""

  
  if (!name.value || !email.value || !password.value) {
    error.value = "All fields are required"
    return
  }

  if (password.value.length < 6) {
    error.value = "Password must be at least 6 characters"
    return
  }

  const hasLetter = /[a-zA-Z]/.test(password.value)
  const hasNumber = /[0-9]/.test(password.value)

  if (!hasLetter || !hasNumber) {
    error.value = "Password must contain letters and numbers"
    return
  }

  try {
    const res = await axios.post(
      "http://localhost:3000/api/auth/signup", 
      {
        name: name.value,
        email: email.value,
        password: password.value
      }
    )

    alert(res.data.message || "Account created successfully 🎉")

   
    name.value = ""
    email.value = ""
    password.value = ""

  } catch (err) {
    console.log(err)

    error.value =
      err.response?.data?.message ||
      "Server error or backend not running ❌"
  }
}
</script>