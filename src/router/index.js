import { createRouter, createWebHistory } from 'vue-router'

import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import PatientsView  from '../views/PatientsView.vue'
import PatientsDetailsView  from '../views/PatientsDetailsView.vue'
import ChatView from '../views/ChatView.vue'


import { useAuthStore } from '../stores/auth.store';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: LoginView
    },
    {
      path: '/register',
      name: 'Cadastro',
      component: RegisterView
    },
    {
      path: '/',
      name: 'Patients',
      component: PatientsView
    },
    {
      path: '/patientDetail',
      name: 'PatientsDetails',
      component: PatientsDetailsView
    },
    {
      path: '/chat',
      name: 'Chat',
      component: ChatView
    }
  ]
})

router.beforeEach(async (to) => {
  const publicPages = ['/login', '/register'];
  const authRequired = !publicPages.includes(to.path);
  const authStore = useAuthStore();

  console.log(!authStore.user)
  if (authRequired && !authStore.user) {
    authStore.returnUrl = to.fullPath;
    return '/login';
  }
})

export default router
