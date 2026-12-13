<template>
  <main class="loginform">
    <p v-if="loading" class="error">Loading...</p>

    <form v-else-if="post" @submit.prevent="updatePost">
      <label class="headertext">A Post</label>

      <div class="field">
        <label for="post-body">Body</label>
        <textarea id="post-body" v-model="editedBody" rows="4"></textarea>
      </div>

      <p v-if="error" class="error">{{ error }}</p>

      <div class="buttons">
        <button class="button2" type="submit">Update</button>
        <button class="button2" type="button" @click="deletePost">Delete</button>
      </div>
    </form>

    <p v-else class="error">{{ error }}</p>
  </main>
</template>

<script>
export default {
  name: "PostView",

  data() {
    return {
      post: null,
      editedBody: "",
      loading: true,
      error: null,
    };
  },

  mounted() {
    this.fetchPost();
  },

  methods: {
    authHeaders() {
      return {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("token"),
      };
    },

    handleAuthError(response) {
      if (response.status === 401 || response.status === 403) {
        localStorage.removeItem("token");
        this.$router.push("/login");
        return true;
      }
      return false;
    },

    async fetchPost() {
      this.loading = true;
      this.error = null;

      try {
        const id = this.$route.params.id;
        const response = await fetch(`http://localhost:3000/api/posts/${id}`, {
          headers: this.authHeaders(),
        });

        if (this.handleAuthError(response)) return;

        if (!response.ok) {
          throw new Error("Post not found");
        }

        this.post = await response.json();
        this.editedBody = this.post.body;
      } catch (error) {
        this.error = error.message;
      } finally {
        this.loading = false;
      }
    },

    async updatePost() {
      this.error = null;

      if (!this.editedBody.trim()) {
        this.error = "Post body is required";
        return;
      }

      try {
        const response = await fetch(
          `http://localhost:3000/api/posts/${this.$route.params.id}`,
          {
            method: "PUT",
            headers: this.authHeaders(),
            body: JSON.stringify({ body: this.editedBody.trim() }),
          },
        );

        if (this.handleAuthError(response)) return;

        if (!response.ok) {
          throw new Error("Failed to update post");
        }

        this.$router.push("/home");
      } catch (error) {
        this.error = error.message;
      }
    },

    async deletePost() {
      if (!confirm("Are you sure you want to delete this post?")) return;

      try {
        const response = await fetch(
          `http://localhost:3000/api/posts/${this.$route.params.id}`,
          {
            method: "DELETE",
            headers: this.authHeaders(),
          },
        );

        if (this.handleAuthError(response)) return;

        if (!response.ok) {
          throw new Error("Failed to delete post");
        }

        this.$router.push("/home");
      } catch (error) {
        this.error = error.message;
      }
    },
  },
};
</script>