<template>
  <AppTable
    :tableData="getAllPartners?.data"
    :columns="requestColumns"
    :clickRowAction="openPartnerCardBiId"
  />
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import AppTable from "@/components/ui/AppTable.vue";
export default {
  name: "PartnerTable",
  data() {
    return {
      requestColumns: [
        { key: "id", label: "ID" },
        { key: "name", label: "Имя партнёра" },
        { key: "city", label: "Город" },
        { key: "status", label: "Статус" },
        { key: "date", label: "Дата создания" },
      ],
    };
  },
  components: {
    AppTable,
  },
  computed: {
    ...mapGetters("partners", ["getAllPartners"]),
  },
  methods: {
    ...mapActions("partners", ["fetchPartners", "fetchPartnerById"]),
    openPartnerCardBiId(id) {
      this.fetchPartnerById(id);
    },
  },
  mounted() {
    this.fetchPartners();
  },
};
</script>
