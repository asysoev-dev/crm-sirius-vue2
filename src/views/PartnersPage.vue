<template>
  <div class="row m-0">
    <div class="col-12 p-2">
      <div class="p-3">
        <AppError />
      </div>
    </div>
    <div class="col-3 p-2">
      <PartnerFilter />
    </div>
    <div class="col-3 p-2">
      <PartnerSearch />
    </div>
    <div class="col-offset-7 p-2"></div>
    <div class="col-md-8 p-2">
      <PartnerTable />
    </div>
    <div class="col-md-4 p-2">
      <div class="p-3">
        <PartnerCard />
      </div>
    </div>
    <div class="col-12 p-2">
      <div class="p-3">
        <PartnerPagination />
      </div>
    </div>
  </div>
</template>

<script>
import PartnerFilter from "@/components/partners/PartnerFilter.vue";
import PartnerSearch from "@/components/partners/PartnerSearch.vue";
import PartnerTable from "@/components/partners/PartnerTable.vue";
import PartnerCard from "@/components/partners/PartnerCard.vue";
import AppError from "@/components/ui/AppError.vue";
import PartnerPagination from "@/components/partners/PartnerPagination.vue";
export default {
  name: "PartnersPage",
  components: {
    PartnerFilter,
    PartnerSearch,
    PartnerTable,
    PartnerCard,
    AppError,
    PartnerPagination,
  },
};
</script>
