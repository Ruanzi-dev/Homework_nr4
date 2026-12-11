<template>
  <div class="add-post">
    <h1>Add a new post</h1>

    <form @submit.prevent="addPost">
      <label for="post-body">Post content</label>

      <textarea
        id="post-body"
        v-model="body"
        placeholder="Write your post here..."
        rows="8"
        required
      ></textarea>

      <p v-if="error" class="error">
        {{ error }}
      </p>

      <button type="submit" :disabled="loading || !body.trim()">
        {{ loading ? "Adding..." : "Add Post" }}
      </button>
    </form>
  </div>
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
          throw new Error("You must be logged in to add a post");
        }

        const response = await fetch("http://localhost:3000/api/posts", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            body: this.body.trim(),
          }),
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Failed to add post");
        }

        await this.$store.dispatch("fetchPosts");

        this.$router.push("/");
      } catch (error) {
        this.error = error.message;
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
