import api from "./axios";

export const getUserItems = () => {
  return api.get("/items");
};


export const createItem = (title) => {
  return api.post("/items", { title });
};

export const searchItems = ({ query, limit = 10, cursor }) => {
  const params = { q: query, limit };
  if (cursor) params.cursor = JSON.stringify(cursor);

  return api.get("/items/search", { params });
};