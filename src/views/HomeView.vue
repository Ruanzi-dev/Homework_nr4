<template>
  <main class="main">
    <div class="buttonContainer">
      <button class="button2" type="button" @click="logout">Logout</button>
    </div>

    <p v-if="error" class="error">{{ error }}</p>

    <div
      v-for="p in posts"
      :key="p.id"
      class="post"
      @click="$router.push('/posts/' + p.id)"
    >
      <div class="post-header">{{ formatDate(p.created_at) }}</div>
      <p class="post-text">{{ p.body }}</p>
    </div>

    <div class="buttonContainer">
      <button class="button2" type="button" @click="$router.push('/add-post')">
        Add post
      </button>
      <button class="button2" type="button" @click="deleteAll">Delete all</button>
    </div>
  </main>
</template>

<script>
export default {
  name: "HomeView",
  data() {
    return { posts: [], error: "" };
  },
  mounted() {
    this.loadPosts();
  },
  methods: {
    authHeaders() {
      return {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("token"),
      };
    },
    handleAuthError(res) {
      if (res.status === 401 || res.status === 403) {
        this.logout();
        return true;
      }
      return false;
    },
    async loadPosts() {
      try {
        const res = await fetch("http://localhost:3000/api/posts", {
          headers: this.authHeaders(),
        });
        if (this.handleAuthError(res)) return;
        this.posts = await res.json();
      } catch (e) {
        this.error = "Could not reach the server";
      }
    },
    async deleteAll() {
      if (!confirm("Delete all posts?")) return;
      try {
        const res = await fetch("http://localhost:3000/api/posts", {
          method: "DELETE",
          headers: this.authHeaders(),
        });
        if (this.handleAuthError(res)) return;
        this.posts = [];
      } catch (e) {
        this.error = "Could not reach the server";
      }
    },
    formatDate(d) {
      return new Date(d).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    },
    logout() {
      localStorage.removeItem("token");
      this.$router.push("/login");
    },
  },
};
</script>