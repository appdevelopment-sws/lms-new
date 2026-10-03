import axiosInstance from "@/app/utils/axiosinterceptor";

export const CareerServices = {
  // Public - Apply for career with multipart form data
  applyCareer: async (formData) => {
    const response = await axiosInstance.post("/career/apply", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },

  // Admin - Get all applications
  getAllApplications: async (params = {}) => {
    const response = await axiosInstance.get("/career/all", { params });
    return response.data;
  },

  // Admin - Get application details by ID
  getApplicationById: async (id) => {
    const response = await axiosInstance.get(`/career/${id}`);
    return response.data;
  },

  // Admin - Update application status
  updateStatus: async (id, status) => {
    const response = await axiosInstance.put(`/career/update-status/${id}`, { status });
    return response.data;
  },

  // Admin - Delete application
  deleteApplication: async (id) => {
    const response = await axiosInstance.delete(`/career/${id}`);
    return response.data;
  },
};
