import axios from "axios";

const API_BASE_URL = "http://localhost:8001";

export interface EvaluationResult {
  msme_id: string;
  score: number;
  category: "disciplined" | "yes to go" | "non-disciplined" | "no to go";
  reasoning: string[];
  raw_features: Record<string, number | string>;
}

export interface UploadResult {
  rows_loaded: number;
  msme_ids: string[];
}

export const api = {
  async evaluateApplicant(msmeId: string): Promise<EvaluationResult> {
    const response = await axios.get(`${API_BASE_URL}/evaluate/${msmeId}`);
    return response.data;
  },

  async uploadData(file: File): Promise<UploadResult> {
    const formData = new FormData();
    formData.append("file", file);
    const response = await axios.post(`${API_BASE_URL}/upload-data`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },
};
