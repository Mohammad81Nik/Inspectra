import axiosInstance from "#/features/shared/lib/axios";
import type { IApiResponse } from "#/features/shared/types/api";
import type { SearchParamsDto } from "../schemas";
import type { ILog } from "../types/entity";

export const logServices = {
  async findAll(searchParams?: SearchParamsDto) {
    try {
      const response = await axiosInstance.get<IApiResponse<ILog[]>>("/logs", {
        params: searchParams,
      });

      console.log(response.data);

      return response.data;
    } catch (err) {
      throw err;
    }
  },
};
