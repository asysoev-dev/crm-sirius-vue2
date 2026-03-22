<template>
  <table class="table table-hover table-bordered table-sm">
    <thead class="table-light">
      <tr>
        <th v-for="column in columns" :key="column.key" scope="col">
          {{ column.label }}
        </th>
      </tr>
    </thead>
    <tbody>
      <tr
        v-for="item in tableData"
        :key="item.id"
        @click="clickRowAction(item.id)"
      >
        <td v-for="column in columns" :key="column.key">
          <div v-if="column.key === 'date'">
            {{ formatDate(item[column.key]) }}
          </div>
          <div v-else>
            {{ item[column.key] }}
          </div>
        </td>
      </tr>
      <tr v-if="(!tableData || tableData.length === 0) && !loading">
        <td :colspan="columns.length" class="text-center">Нет данных</td>
      </tr>
      <tr v-if="loading">
        <td :colspan="columns.length" class="text-center">Загрузка...</td>
      </tr>
    </tbody>
  </table>
</template>

<script>
import { mapGetters } from "vuex";
import { formatDate } from "@/utils/formatters";
export default {
  name: "AppTable",
  props: {
    tableData: Array,
    columns: Array,
    clickRowAction: Function,
  },
  computed: {
    ...mapGetters("partners", {
      loading: "getLoading",
    }),
  },
  methods: {
    formatDate(dateString) {
      return formatDate(dateString);
    },
  },
};
</script>
