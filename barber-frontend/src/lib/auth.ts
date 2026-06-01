export const saveToken = (token: string) =>
  localStorage.setItem("accessToken", token);

export const getToken = (): string | null =>
  localStorage.getItem("accessToken");

export const removeToken = () => localStorage.removeItem("accessToken");

export const saveClient = (client: object) =>
  localStorage.setItem("client", JSON.stringify(client));

export const getClient = () => {
  if (typeof window === "undefined") return null;
  const data = localStorage.getItem("client");
  return data ? JSON.parse(data) : null;
};

export const saveBarberToken = (token: string) =>
  localStorage.setItem("barberToken", token);

export const getBarberToken = (): string | null => {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("barberToken");
};

export const removeBarberToken = () => localStorage.removeItem("barberToken");
