import { getBarberToken } from "./auth";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

const authHeader = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("barberToken")}`,
});

export const removeClient = () => localStorage.removeItem("client");

export const clearAllAuth = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("client");
  localStorage.removeItem("barberToken");
};

export const api = {
  // ===== Client Auth =====
  register: async (qrCode: string, name?: string) => {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ qrCode, name }),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  login: async (qrCode: string) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ qrCode }),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  logout: async () => {
    return { message: "Erfolgreich abgemeldet(Kunde)" };
  },

  // ===== Barber Auth =====
  barberLogin: async (username: string, password: string) => {
    const res = await fetch(`${BASE_URL}/barber-auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  barberLogout: async () => {
    return { message: "Erfolgreich abgemeldet(Barber)" };
  },

  // ===== Barber Actions =====
  getClient: async (qrCode: string) => {
    const res = await fetch(`${BASE_URL}/client/${qrCode}`, {
      headers: authHeader(),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },
  // =========services=========
  getServices: async () => {
    const res = await fetch(`${BASE_URL}/visit/services`, {
      headers: authHeader(),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  addServices: async (name: string, points: number) => {
    const res = await fetch(`${BASE_URL}/visit/services`, {
      method: "POST",
      headers: authHeader(),
      body: JSON.stringify({ name, points }),
    });

    if (!res.ok) {
      throw new Error((await res.json()).message);
    }

    return res.json();
  },
  // =========visits============
  addVisit: async (qrCode: string, serviceId: string) => {
    const res = await fetch(`${BASE_URL}/visit`, {
      method: "POST",
      headers: authHeader(),
      body: JSON.stringify({ qrCode, serviceId }),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  barberRegister: async (username: string, password: string) => {
    const res = await fetch(`${BASE_URL}/barber-auth/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) throw new Error((await res.json()).message);
    return res.json();
  },

  redeemBonus: async (
    qrCode: string,
    pointsRequired: number,
    bonusTitle: string,
  ) => {
    const res = await fetch(`${BASE_URL}/bonus-items/redeem-direct`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${getBarberToken()}`,
      },
      body: JSON.stringify({ qrCode, pointsRequired, bonusTitle }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.message || "Bonus konnte nicht eingelöst werden.");
    }
    return res.json();
  },

  getClientPublic: async (qrCode: string) => {
    const res = await fetch(`${BASE_URL}/client/${qrCode}/public`);
    if (!res.ok) throw new Error("Punkte konnten nicht geladen werden.");
    return res.json();
  },
};
