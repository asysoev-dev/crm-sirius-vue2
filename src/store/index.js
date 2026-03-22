import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

import partners from "./modules/partners";

export default new Vuex.Store({
  modules: {
    partners,
  },
});
