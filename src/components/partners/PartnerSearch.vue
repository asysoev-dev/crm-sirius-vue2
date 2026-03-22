<template>
  <AppInput
    inputId="searchId"
    inputLabelTitle="Поиск"
    inputName="search"
    @searchAction="debouncedSearch"
  />
</template>

<script>
import { mapActions } from "vuex";
import AppInput from "@/components/ui/AppInput.vue";
import debounce from "@/utils/debounce";
export default {
  name: "PartnerSearch",
  components: {
    AppInput,
  },
  methods: {
    ...mapActions("partners", ["setSearch", "fetchPartners"]),
    searchByValue(value) {
      this.setSearch(value);
      this.fetchPartners();
    },
  },
  created() {
    this.debouncedSearch = debounce(this.searchByValue);
  },
};
</script>
