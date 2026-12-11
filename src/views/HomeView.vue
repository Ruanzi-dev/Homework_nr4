<template>
  <main class="main">
    <router-link to="/add-post" class="add-post-button"> Add Post </router-link>
    <PostItem v-for="post in posts" :key="post.id" :post-id="post.id" />

    <div class="buttonContainer">
      <button class="resetLikesButton" @click="resetLikes">Reset likes</button>
    </div>
  </main>
</template>

<script>
import PostItem from "@/components/PostItem.vue";

export default {
  name: "HomeView",

  components: {
    PostItem,
  },

  computed: {
    posts() {
      return this.$store.getters.posts;
    },
  },

  mounted() {
    this.$store.dispatch("fetchPosts").catch((error) => console.error(error));
  },

  methods: {
    resetLikes() {
      this.$store.commit("resetLikes");
    },
  },
};
</script>
