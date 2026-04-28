import { createRouter, createWebHistory } from '@ionic/vue-router';
import { RouteRecordRaw } from 'vue-router';
import HomePage from '../views/HomePage.vue'
import LoginPage from '@/views/LoginPage.vue';
import RecuperarPage from '@/views/RecuperarPage.vue';
import CadastroPage from '@/views/CadastroPage.vue';

const routes: Array<RouteRecordRaw> = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'Home',
    component: HomePage
  },
  {
    path: '/login',
    name: 'Login',
    component: LoginPage
  },
  {
  path: '/livro/:id',
  component: () => import('@/views/DetalhesPage.vue')
},
  {
    path: '/recuperar',
    name: 'Recuperar',
     component: RecuperarPage
  },
    {
    path: '/cadastro',
    name: 'Cadastro',
     component: CadastroPage

  }
]


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
