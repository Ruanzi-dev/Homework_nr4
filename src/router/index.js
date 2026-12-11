import { createRouter, createWebHashHistory } from "vue-router";
import SignUp from "../views/Signup.vue";
import HomeView from "../views/HomeView.vue";
import PostView from "@/views/PostView.vue";
const routes = [
  {
    path: "/",
    redirect: "/signup",
  },

  {
    path: "/home",
    name: "homeview",
    component: HomeView,
  },
  {
    path: "/signup",
    name: "signup",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: SignUp,
  },
  {
    path: "/posts/:id",
    name: "post",
    component: PostView,
  },
  {
    path: "/add-post",
    name: "addPost",
    component: () => import("../views/AddPost.vue"),
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHashHistory(),
  routes,
});

export default router;
