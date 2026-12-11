<template>
  <div class="post-view">
    <p v-if="loading">Loading...</p>

    <p v-else-if="error">{{ error }}</p>

    <article v-else-if="post" class="post">
      <h2>Post #{{ post.id }}</h2>

      <p>{{ post.created_at }}</p>

      <textarea v-model="editedBody" rows="5"></textarea>

      <div class="buttons">
        <button @click="updatePost">Update</button>

        <button @click="deletePost">Delete</button>
      </div>
    </article>
  </div>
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

  methods: {
    async fetchPost() {
      this.loading = true;
      this.error = null;

      try {
        const id = this.$route.params.id;

        const response = await fetch(`http://localhost:3000/api/posts/${id}`);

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
      try {
        const response = await fetch(
          `http://localhost:3000/api/posts/${this.$route.params.id}`,
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              body: this.editedBody,
            }),
          },
        );

        if (!response.ok) {
          throw new Error("Failed to update post");
        }

        this.post = await response.json();
        this.editedBody = this.post.body;

        alert("Post updated successfully");
      } catch (error) {
        this.error = error.message;
      }
    },
    async deletePost() {
      const confirmed = confirm("Are you sure you want to delete this post?");

      if (!confirmed) return;

      try {
        const response = await fetch(
          `http://localhost:3000/api/posts/${this.$route.params.id}`,
          {
            method: "DELETE",
          },
        );

        if (!response.ok) {
          throw new Error("Failed to delete post");
        }

        this.$router.push("/");
      } catch (error) {
        this.error = error.message;
      }
    },
  },

  mounted() {
    this.fetchPost();
  },
};
</script>
