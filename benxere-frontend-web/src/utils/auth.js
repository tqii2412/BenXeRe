export const normalizeRole = (role) => {
  if (!role) {
    return null;
  }

  return String(role)
    .trim()
    .toLowerCase()
    .replace(/^role_/, "")
    .replace(/\s+/g, "_")
    .replace("busowner", "bus_owner");
};

export const decodeJwt = (token) => {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((char) => `%${(`00${char.charCodeAt(0).toString(16)}`).slice(-2)}`)
        .join("")
    );

    return JSON.parse(jsonPayload);
  } catch (error) {
    console.error("Error decoding token:", error);
    return null;
  }
};

export const buildUserFromToken = (token, fallback = {}) => {
  const payload = decodeJwt(token);
  const normalizedRole = normalizeRole(payload?.role || payload?.scope || fallback.role);

  return {
    email: fallback.email || payload?.sub || null,
    role: normalizedRole,
    firstName: fallback.firstName || null,
    lastName: fallback.lastName || null,
    fullName: fallback.fullName || null,
    exp: payload?.exp || null,
    iat: payload?.iat || null,
    id: fallback.userId || fallback.id || payload?.userId || payload?.jti || null,
  };
};

export const getDashboardPathForRole = (role) => {
  const normalizedRole = normalizeRole(role);

  switch (normalizedRole) {
    case "admin":
    case "manager":
      return "/admin/dashboard";
    case "bus_owner":
    case "staff":
    case "driver":
    case "assistant_driver":
      return "/bus-owner/dashboard";
    case "customer_care":
      return "/customer-care/schedules";
    case "customer":
    case "user":
    default:
      return "/";
  }
};

export const isManagementRole = (role) => getDashboardPathForRole(role) !== "/";
