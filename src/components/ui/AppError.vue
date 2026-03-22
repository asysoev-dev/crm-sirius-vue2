<template>
  <div v-if="getError !== ''" class="text-danger">Ошибка: {{ getError }}</div>
</template>

<script>
import { mapGetters } from "vuex";
export default {
  name: "AppError",
  computed: {
    ...mapGetters("partners", ["getError"]),
  },
};
</script>
