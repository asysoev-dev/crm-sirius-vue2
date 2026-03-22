<template>
  <div id="app">
    <!-- В данном случае использую только AdminLayout как-будто я авторизованный пользователь -->
    <AdminLayout />
  </div>
</template>

<script>
import AdminLayout from "./layouts/AdminLayout.vue";

export default {
  name: "App",
  components: {
    AdminLayout,
  },
};
</script>
