import axiosInstance from "#/features/shared/lib/axios";
import type { SearchParamsDto } from "../schemas";

export const logServices = {
  async findAll(searchParams?: SearchParamsDto) {
    try {
      const response = await axiosInstance.get("/logs", {
        params: searchParams,
      });

      return response.data;
    } catch (err) {
      throw err;
    }
  },
};
