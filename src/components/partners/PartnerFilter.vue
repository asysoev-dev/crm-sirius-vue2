<template>
  <AppSelect
    selectId="filterId"
    selectLabelTitle="Фильтр"
    selectName="filter"
    :selectOptionsList="partnersStatusList"
    @changeAction="filterByValue"
  />
</template>

<script>
import { mapActions } from "vuex";
import AppSelect from "@/components/ui/AppSelect.vue";

export default {
  name: "PartnerFilter",
  components: {
    AppSelect,
  },
  data() {
    return {
      partnersStatusList: [
        { id: 1, title: "новая", value: "новая" },
        { id: 2, title: "в работе", value: "в работе" },
        { id: 3, title: "одобрена", value: "одобрена" },
        { id: 4, title: "отклонена", value: "отклонена" },
      ],
    };
  },
  methods: {
    ...mapActions("partners", ["setFilter", "fetchPartners"]),
    filterByValue(value) {
      this.setFilter(value);
      this.fetchPartners();
    },
  },
};
</script>
