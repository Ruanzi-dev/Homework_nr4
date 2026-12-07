import { createStore } from "vuex";

export default createStore({
  state: {
    posts: [],
  },

  getters: {
    posts: (state) => state.posts,

    postById: (state) => (id) =>
      state.posts.find((post) => post.id === Number(id)),
  },

  mutations: {
    setPosts(state, posts) {
      state.posts = posts;
    },
  },

  actions: {
    async fetchPosts({ commit }) {
      console.log("Fetching posts...");

      const response = await fetch("http://localhost:3000/api/posts");

      console.log("Response status:", response.status);

      if (!response.ok) {
        throw new Error("HTTP error " + response.status);
      }

      const posts = await response.json();

      console.log("Received posts:", posts);

      commit("setPosts", posts);
    },
  },

  modules: {},
});
