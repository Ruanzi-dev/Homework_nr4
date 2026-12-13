<template>
  <main class="loginform">
    <form @submit.prevent="submit">
      <label class="headertext">Login</label>
      <label class="Description">
        <input class="username" type="email" v-model="email" placeholder="Email" />
      </label>
      <label class="Insert">
        <input type="password" v-model="password" placeholder="Password" />
      </label>
      <p v-if="serverError" class="error">{{ serverError }}</p>
      <div class="buttons">
        <button class="button2" type="submit">Login</button>
        <span class="or">Or</span>
        <button class="button2" type="button" @click="$router.push('/signup')">
            Sign up
            </button>
        </div>
    </form>
  </main>
</template>

<script>
export default {
  name: "LoginView",
  data() {
    return { email: "", password: "", serverError: "" };
  },
  methods: {
    async submit() {
      this.serverError = "";

      try {
        const res = await fetch("http://localhost:3000/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: this.email, password: this.password }),
        });
        const data = await res.json();

        if (!res.ok) {
          this.serverError = data.error;
          return;
        }

        localStorage.setItem("token", data.token);
        this.$router.push("/home");
      } catch (e) {
        console.error("Fetch error:", e);
        this.serverError = "Could not reach the server";
      }
    },
  },
};
</script>