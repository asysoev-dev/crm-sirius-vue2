import Vue from "vue";
import Vuex from "vuex";

Vue.use(Vuex);

import partners from "./modules/partners";
import ui from "./modules/ui";

export default new Vuex.Store({
  modules: {
    partners,
    ui,
  },
});
