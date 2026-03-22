<template>
  <div>
    <label :for="selectId">{{ selectLabelTitle }}</label>
    <select :name="selectName" :id="selectId" :value="value" @change="onChange">
      <option value="">Выберете значение</option>
      <option
        v-for="option in selectOptionsList"
        :key="option.id"
        :value="option.value"
      >
        {{ option.title }}
      </option>
    </select>
  </div>
</template>

<script>
export default {
  name: "AppSelect",
  emits: ["changeAction", "input"],
  props: {
    selectId: String,
    value: String,
    selectLabelTitle: String,
    selectName: String,
    selectOptionsList: Array,
    selectDefaultValue: Array,
  },
  methods: {
    onChange(e) {
      this.$emit("input", e.target.value);
      this.$emit("changeAction", e.target.value);
    },
  },
};
</script>
