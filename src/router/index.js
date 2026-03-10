import { createRouter, createWebHistory } from 'vue-router';
import ProductList from '../views/ProductList.vue';
import ProductDetail from '../views/ProductDetail.vue';
import LessonsIndex from '../views/LessonsIndex.vue';
import LessonView from '../views/LessonView.vue';

const routes = [
  {
    path: '/',
    name: 'ProductList',
    component: ProductList,
  },
  {
    path: '/product/:id',
    name: 'ProductDetail',
    component: ProductDetail,
  },
  {
    path: '/lessons',
    name: 'LessonsIndex',
    component: LessonsIndex,
  },
  {
    path: '/lessons/:slug',
    name: 'LessonView',
    component: LessonView,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
