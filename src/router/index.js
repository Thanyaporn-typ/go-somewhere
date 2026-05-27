import Vue from 'vue'
import VueRouter from 'vue-router'
import Pattaya from '../views/Pattaya.vue'

Vue.use(VueRouter)

const routes = [
  { path: '/', component: Pattaya },
  { path: '/pattaya', component: Pattaya }
]

const router = new VueRouter({
  routes
})

export default router
