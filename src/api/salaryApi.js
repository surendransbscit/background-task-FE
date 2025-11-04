import axios from "axios";

const API_BASE = "http://127.0.0.1:8000";

export const startSalaryTask = async () => {
  const response = await axios.get(`${API_BASE}/salaryCelery/`);
  return response.data;
};

export const getTaskStatus = async (taskId) => {
  const response = await axios.get(`${API_BASE}/check_task/${taskId}/`);
  return response.data;
};
