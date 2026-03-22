import {
  getPartners,
  getPartnerById,
  updatePartnerStatus,
} from "@/api/partners";

export default {
  namespaced: true,
  state: {
    loading: false,
    error: "",
    allPartners: null,
    currentPartner: null,
    requestParams: {
      page: 1,
      perPage: 20,

      search: "",
      status: "",
    },
  },
  actions: {
    async fetchPartners({ commit, state }) {
      commit("setLoading", true);
      const params = {
        _page: state.requestParams.page,
        _per_page: state.requestParams.perPage,
        ...(state.requestParams.search
          ? {
              _where: JSON.stringify({
                or: [
                  { name: { contains: state.requestParams.search } },
                  { city: { contains: state.requestParams.search } },
                ],
              }),
            }
          : {}),
        ...(state.requestParams.status
          ? { ["status:contains"]: state.requestParams.status }
          : {}),
      };
      try {
        const partners = await getPartners(params);
        commit("setAllPartners", partners.data);
      } catch (error) {
        commit("setError", error.message);
      } finally {
        commit("setLoading", false);
      }
    },
    async fetchPartnerById({ commit }, partnerId) {
      commit("setLoading", true);
      try {
        const partnerById = await getPartnerById(partnerId);
        commit("setCurrentPartner", partnerById.data);
      } catch (error) {
        commit("setError", error);
      } finally {
        commit("setLoading", false);
      }
    },
    async patchPartnerStatusById({ commit, dispatch, state }, status) {
      commit("setLoading", true);
      try {
        const updatedPartnerById = await updatePartnerStatus(
          state.currentPartner.id,
          status
        );
        commit("setCurrentPartner", updatedPartnerById.data);
        dispatch("fetchPartners");
      } catch (error) {
        commit("setError", error);
      } finally {
        commit("setLoading", false);
      }
    },
    setSearch({ commit }, params) {
      commit("updateSearch", params);
    },
    setFilter({ commit }, params) {
      commit("updateFilter", params);
    },
  },
  mutations: {
    setLoading(state, status) {
      state.loading = status;
    },
    setError(state, status) {
      state.error = status;
    },
    setAllPartners(state, partnersData) {
      state.allPartners = partnersData;
    },
    setCurrentPartner(state, partnerByIdData) {
      state.currentPartner = partnerByIdData;
    },
    updateSearch(state, searchValue) {
      state.requestParams.search = searchValue;
    },
    updateFilter(state, filterValue) {
      state.requestParams.status = filterValue;
    },
  },
  getters: {
    getLoading(state) {
      return state.loading;
    },
    getError(state) {
      return state.error;
    },
    getAllPartners(state) {
      return state.allPartners;
    },
    getCurrentPartner(state) {
      return state.currentPartner;
    },
    getRequestParams(state) {
      return state.requestParams;
    },
  },
};
