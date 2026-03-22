<template>
  <div>
    <AppButton buttonName="Назад" :buttonAction="goToPrevPage" />
    <AppButton buttonName="Вперед" :buttonAction="goToNextPage" />
  </div>
</template>

<script>
import AppButton from "@/components/ui/AppButton.vue";
export default {
  name: "AppPagination",
  components: {
    AppButton,
  },
  methods: {
    goToPrevPage() {
      console.log("goToPrevPage");
    },
    goToNextPage() {
      console.log("goToNextPage");
    },
  },
};
</script>
