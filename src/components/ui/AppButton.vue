<template>
  <button @click="buttonAction">{{ buttonName }}</button>
</template>

<script>
export default {
  name: "AppButton",
  props: {
    buttonName: String,
    buttonAction: Function,
  },
};
</script>
