import { createRouter, createWebHistory } from 'vue-router'

import Dashboard from '../views/Dashboard.vue'
import Cart from '../views/Cart.vue'
import ThankYou from '../views/ThankYou.vue'
import Login from '../views/Login.vue'
import Signup from '../views/Signup.vue'

const routes = [
  { path: '/', component: Dashboard },
  { path: '/cart', component: Cart },
  { path: '/login', component: Login },
  { path: '/signup', component: Signup },

 
  {
    path: '/thank-you',
    component: ThankYou,
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})


router.beforeEach((to, from, next) => {
  const user = localStorage.getItem("user")


  if (to.meta.requiresAuth && !user) {
    alert("❌ Please login first")


    next("/login")
  } else {
    next()
  }
})

export default router