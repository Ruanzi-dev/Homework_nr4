import { createRouter, createWebHashHistory } from "vue-router";
import SignUp from "../views/Signup.vue";
import HomeView from "../views/HomeView.vue";
import PostView from "@/views/PostView.vue";
import LoginView from "@/views/LoginView.vue";
import ContactsView from "@/views/ContactsView.vue";

const routes = [
  {
    path: "/contacts",
    name: "contacts",
    component: ContactsView
  },
  {
    path: "/",
    redirect: "/signup",
  },
  {
    path: "/login",
    name: "/login",
    component: LoginView
  },

  {
    path: "/home",
    name: "homeview",
    component: HomeView,
    meta: { requiresAuth: true },

    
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
    meta: { requiresAuth: true },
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
router.beforeEach((to) => {
  if (to.meta.requiresAuth && !localStorage.getItem("token")) {
    return "/login";
  }
});

export default router;
