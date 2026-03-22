<template>
  <div>
    <label :for="inputId">{{ inputLabelTitle }}</label>
    <input
      :name="inputName"
      :id="inputId"
      v-model="inputValue"
      @input="onInput"
    />
  </div>
</template>

<script>
export default {
  name: "AppInput",
  emits: ["searchAction"],
  props: {
    inputId: String,
    inputLabelTitle: String,
    inputName: String,
  },
  data() {
    return {
      inputValue: "",
    };
  },
  methods: {
    onInput() {
      this.$emit("searchAction", this.inputValue);
    },
  },
};
</script>
