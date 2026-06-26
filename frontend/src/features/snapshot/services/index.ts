import axiosInstance from "#/features/shared/lib/axios";

export const snapshotServices = {
  async getSnapshot() {
    try {
      const response = await axiosInstance.get("/snapshot");

      return response.data;
    } catch (err) {
      throw err;
    }
  },
};
