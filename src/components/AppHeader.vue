<template>
  <header class="header">
    <nav class="nav">
      <ul class="header-content">
        <li><router-link to="/home">Home</router-link></li>
        <li><router-link to="/contacts">Contacts</router-link></li>
      </ul>
    </nav>
    <div v-if="userEmail" class="user-info">
      <span>Logged in as {{ userEmail }}</span>
      <button class="button2" type="button" @click="logout">Logout</button>
    </div>
  </header>
</template>

<script>
export default {
  name: "AppHeader",
  data() {
    return { userEmail: "" };
  },
  created() {
    this.readUser();
  },
  watch: {
    $route() {
      this.readUser();
    },
  },
  methods: {
    readUser() {
      const token = localStorage.getItem("token");
      if (!token) {
        this.userEmail = "";
        return;
      }
      try {
        const payload = JSON.parse(atob(token.split(".")[1]));
        this.userEmail = payload.email || "";
      } catch (e) {
        this.userEmail = "";
      }
    },
    logout() {
      localStorage.removeItem("token");
      this.userEmail = "";
      this.$router.push("/login");
    },
  },
};
</script>