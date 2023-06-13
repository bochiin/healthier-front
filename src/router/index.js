import { createRouter, createWebHistory } from 'vue-router'

import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import PatientsView  from '../views/PatientsView.vue'
import PatientsDetailsView  from '../views/PatientsDetailsView.vue'
import ChatView from '../views/ChatView.vue'
import DoctorsView from '../views/DoctorsView.vue'
import DoctorPatientAssociation  from '../views/DoctorPatientAssociation.vue'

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
      path: '/registerDoctor/:userEdit?',
      name: 'Cadastro',
      component: RegisterView,
      props: route => ({ userEdit: parseInt(route.params.userEdit)}),

    },
    {
      path: '/',
      name: 'Patients',
      component: PatientsView
    },
    {
      path: '/patientDetail/:patientId',
      name: 'PatientsDetails',
      component: PatientsDetailsView,
      props: route => ({ patientId: parseInt(route.params.patientId)})
    },
    {
      path: '/chat',
      name: 'Chat',
      component: ChatView
    },
    {
      path: '/doctors',
      name: 'doctors',
      component: DoctorsView
    },
    {
      path: '/association',
      name: 'association',
      component: DoctorPatientAssociation
    }
  ]
})

router.beforeEach(async (to) => {
  const publicPages = ['/login'];
  const authRequired = !publicPages.includes(to.path);
  const authStore = useAuthStore();

  if (authRequired && !authStore.user) {
    authStore.returnUrl = to.fullPath;
    return '/login';
  }
})

export default router
