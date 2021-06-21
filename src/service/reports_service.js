import { GET_DATASET_STATS } from "../constants/api_paths"
import axios from "axios";

export const reportsService = {
  fetchDatasetStats
};

export async function fetchDatasetStats() {

    const response = await axios.get(GET_DATASET_STATS);
    return response;

}