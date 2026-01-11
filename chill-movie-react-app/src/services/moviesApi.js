import axios from "axios";

const API_URL = "https://6957e2a7f7ea690182d360c9.mockapi.io/movies";

export const getMovies = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};
