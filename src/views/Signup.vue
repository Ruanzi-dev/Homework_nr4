<template>
  <main class="loginform">
    <form @submit.prevent="submit">
      <label class="headertext">Sign up</label>
      <label class="Description">
        <input class="username" type="email" v-model="email" placeholder="Email"/>
      </label>
      <label class="Insert">
        <input type="password" v-model="password"  placeholder="Password"/>
      </label>
      <div v-if="submitted && errors.length" class="error">
        <p>The password is not valid:</p>
        <p v-for="err in errors" :key="err">{{ err }}</p>
    </div> 
    <p>Already registered? <router-link to="/login">Login</router-link></p>
      <p v-if="serverError" class="error">{{ serverError }}</p>
      <label class="Create">
        <button class="button2" type="submit">Sign up</button>
      </label>
      
    </form>
  </main>
</template>

<script>
export default {
  name: 'SignUp',
   data() {
    return {email: "", password: "", submitted:false, serverError: ""};
  },
  computed: {
    errors (){
        const passwordenter = this.password;
        const errors = [];
        if (passwordenter.length < 8){
            errors.push("The password should be atleast 8 characters")
        }
        if (passwordenter.length >= 15){
            errors.push("The password should not be longer than 15 characters")
        }
        let upper = 0, lower = 0, digits = 0, underscore = 0;
        for (let i = 0; i < passwordenter.length; i++) {
            const c = passwordenter[i];
        if (c >= "A" && c <= "Z") upper++;
        else if (c >= "a" && c <= "z") lower++;
        else if (c >= "0" && c <= "9") digits++;
        else if (c == "_") underscore++;
        }
        if (upper < 1){
            errors.push("The password must include one uppercase letter")
        }
        if (lower < 2){
            errors.push("The password must include atleast 2 lowercase letters")
        }
        if (digits < 1){
            errors.push("The password must include atleast 1 digit")
        }
        if (!(passwordenter[0] >= "A" && passwordenter[0] <= "Z")){
            errors.push("The password should start with an Uppercase letter")
        }
        if (underscore < 1){
            errors.push("The password should have one "+ "_" + " character")
        }
        return errors;
    },
},
 methods: {
    async submit() {
      this.submitted = true;
      this.serverError = "";

      if (this.errors.length > 0) {
        return;
      }

      try {
        const res = await fetch("http://localhost:3000/auth/signup", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: this.email, password: this.password }),
        });
        const data = await res.json();

        console.log("Response status:", res.status);
        console.log("Response data:", data);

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
