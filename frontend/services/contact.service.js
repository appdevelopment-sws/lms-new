import axiosInstance from "@/app/utils/axiosinterceptor";

export const ContactServices = {

getContactById: async (id) => {
    const response = await axiosInstance.get(`/contact/${id}`);
    return response.data;
  },

  getContact: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    const response = await axiosInstance.get(
      `/contact/all${queryString ? `?${queryString}` : ""}`
    );
    return response.data;
  },

  updateContactStatus: async (id, payload) => {
    const response = await axiosInstance.put(
      `/contact/update-status/${id}`,
      payload
    );
    return response.data;
  },

deleteContact: async (id) => {
    const response = await axiosInstance.delete(`/contact/${id}`);
    return response.data;
  },

createContact: async (contactData) => {
    const response = await axiosInstance.post("/contact/create", contactData);
    return response.data;
  }
};
