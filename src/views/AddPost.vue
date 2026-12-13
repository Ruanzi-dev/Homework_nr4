<template>
  <main class="loginform">
    <form @submit.prevent="addPost">
      <label class="headertext">Add Post</label>

      <div class="field">
        <label for="post-body">Body</label>
        <textarea
          id="post-body"
          v-model="body"
          placeholder="Write your post here..."
          rows="4"
        ></textarea>
      </div>

      <p v-if="error" class="error">{{ error }}</p>

      <div class="buttons">
        <button class="button2" type="submit" :disabled="loading || !body.trim()">
          {{ loading ? "Adding..." : "Add" }}
        </button>
      </div>
    </form>
  </main>
</template>

<script>
export default {
  name: "AddPost",

  data() {
    return {
      body: "",
      loading: false,
      error: null,
    };
  },

  methods: {
    async addPost() {
      if (!this.body.trim()) return;

      this.loading = true;
      this.error = null;

      try {
        const token = localStorage.getItem("token");

        if (!token) {
          this.$router.push("/login");
          return;
        }

        const response = await fetch("http://localhost:3000/api/posts", {          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ body: this.body.trim() }),
        });

        if (response.status === 401 || response.status === 403) {
          localStorage.removeItem("token");
          this.$router.push("/login");
          return;
        }

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Failed to add post");
        }

        this.$router.push("/home");
      } catch (error) {
        this.error = error.message;
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>