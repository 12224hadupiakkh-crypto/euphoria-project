
export async function getCsrfToken() {
  const response = await fetch(
    "/api/auth/csrf",
    {
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new Error("Cannot get CSRF token");
  }

  return await response.json();
}
