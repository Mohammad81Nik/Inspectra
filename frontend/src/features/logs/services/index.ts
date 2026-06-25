import axiosInstance from "#/features/shared/lib/axios";
import type { AxiosError } from "axios";
import type { SearchParamsDto } from "../schemas";

export const logServices = {
  async findAll(searchParams?: SearchParamsDto) {
    try {
      console.log("reached here")
      const response = await axiosInstance.get("/logs", {
        params: searchParams,
      });

      console.log("REACHED HERE AND THE RESPONSE IS: ", response)

      return response.data;
    } catch (err) {
      const error = err as AxiosError;
      console.log('here and the error is: ', error.response)
      throw err;
    }
  },
};
