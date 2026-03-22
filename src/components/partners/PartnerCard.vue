<template>
  <div>
    <div v-if="loading">Загрузка...</div>
    <div v-if="!partner && !loading">Партнер не выбран</div>
    <div v-else>
      <div>ID: {{ partner?.id }}</div>
      <div>Имя: {{ partner?.name }}</div>
      <div>Телефон: {{ partner?.phone }}</div>
      <div>Город: {{ partner?.city }}</div>
      <div>
        <AppSelect
          selectId="filterId"
          selectLabelTitle="Статус:"
          selectName="filter"
          v-model="selectedStatus"
          :selectOptionsList="partnersStatusList"
          @changeAction="changeStatus"
        />
      </div>
      <!-- <div>Статус: {{ partner?.status }}</div> -->
      <div>Комментарий: {{ partner?.comment }}</div>
      <div>Дата создания: {{ formatDate(partner?.date) }}</div>
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import { formatDate } from "@/utils/formatters";
import AppSelect from "@/components/ui/AppSelect.vue";
export default {
  name: "PartnerCard",
  components: {
    AppSelect,
  },
  computed: {
    ...mapGetters("partners", {
      partner: "getCurrentPartner",
      loading: "getLoading",
    }),
  },
  data() {
    return {
      selectedStatus: "",
      partnersStatusList: [
        { id: 1, title: "новая", value: "новая" },
        { id: 2, title: "в работе", value: "в работе" },
        { id: 3, title: "одобрена", value: "одобрена" },
        { id: 4, title: "отклонена", value: "отклонена" },
      ],
    };
  },
  methods: {
    ...mapActions("partners", ["patchPartnerStatusById"]),
    formatDate(dateString) {
      return formatDate(dateString);
    },
    changeStatus(value) {
      this.patchPartnerStatusById(value);
    },
  },
  watch: {
    partner: {
      immediate: true,
      handler(newPartner) {
        if (newPartner?.status) {
          this.selectedStatus = newPartner.status;
        }
      },
    },
  },
};
</script>
