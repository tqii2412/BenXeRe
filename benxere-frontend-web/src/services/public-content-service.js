import api from "./api";

export const getPublicContent = async () => {
  const response = await api.get("/api/public/content");
  return response.data?.result;
};

export const getPublicNewsArticle = async (slug) => {
  const response = await api.get(`/api/public/news/${slug}`);
  return response.data?.result;
};

export const lookupPublicTickets = async ({ email, bookingReference }) => {
  const response = await api.post("/api/public/ticket-lookup", {
    email,
    bookingReference: bookingReference || null,
  });
  return response.data?.result;
};
