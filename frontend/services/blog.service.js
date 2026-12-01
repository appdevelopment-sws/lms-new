import axiosInstance from "../app/utils/axiosinterceptor";

export const blogService = {
  // Public: get published blogs
  getAll: async (params = {}) => {
    const res = await axiosInstance.get("/blogs", { params });
    return res.data;
  },

  // Public: get blog by slug or ID
  getBySlug: async (slug) => {
    const res = await axiosInstance.get(`/blogs/slug/${slug}`);
    return res.data;
  },

  // Admin: get all blogs including drafts
  getAdminAll: async (params = {}) => {
    const res = await axiosInstance.get("/blogs/admin/all", { params });
    return res.data;
  },

  // Admin: create a new blog
  create: async (data, thumbnailFile = null) => {
    let payload;
    let headers = {};

    if (thumbnailFile) {
      payload = new FormData();
      Object.keys(data).forEach((key) => {
        if (Array.isArray(data[key])) {
          payload.append(key, JSON.stringify(data[key]));
        } else {
          payload.append(key, data[key]);
        }
      });
      payload.append("thumbnail", thumbnailFile);
      headers["Content-Type"] = "multipart/form-data";
    } else {
      payload = data;
    }

    const res = await axiosInstance.post("/blogs", payload, { headers });
    return res.data;
  },

  // Admin: update blog
  update: async (id, data, thumbnailFile = null) => {
    let payload;
    let headers = {};

    if (thumbnailFile) {
      payload = new FormData();
      Object.keys(data).forEach((key) => {
        if (Array.isArray(data[key])) {
          payload.append(key, JSON.stringify(data[key]));
        } else {
          payload.append(key, data[key]);
        }
      });
      payload.append("thumbnail", thumbnailFile);
      headers["Content-Type"] = "multipart/form-data";
    } else {
      payload = data;
    }

    const res = await axiosInstance.put(`/blogs/${id}`, payload, { headers });
    return res.data;
  },

  // Admin: delete blog
  delete: async (id) => {
    const res = await axiosInstance.delete(`/blogs/${id}`);
    return res.data;
  },
};
