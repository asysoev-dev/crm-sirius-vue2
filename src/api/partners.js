import api from "./index";

export const getPartners = (params = {}) => {
  return api.get("/partners", { params });
};

export const getPartnerById = (id) => {
  return api.get(`/partners/${id}`);
};

export const updatePartnerStatus = (id, status) => {
  return api.patch(`/partners/${id}`, { status });
};
