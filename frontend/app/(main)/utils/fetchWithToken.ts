export const fetchWithToken = async (url: string, options: RequestInit  = {}) => {
    const token = sessionStorage.getItem("token");
  
    if (!token) {
      // Token missing → redirect using window.location
      window.location.href = "/login";
      return;
    }
    try {
    const payloadBase64 = token.split('.')[1];
    const payloadJson = atob(payloadBase64);
    const payload = JSON.parse(payloadJson);
    const now = Math.floor(Date.now() / 1000); // current time in seconds
    if (payload.exp && payload.exp < now) {
      // Token expired → remove and redirect
      sessionStorage.removeItem("token");
      window.location.href = "/login";
      return;
    }
  } catch (err) {
    
    // Invalid token → remove and redirect
    sessionStorage.removeItem("token");
    window.location.href = "/login";
    return;
  }
  
    const headers = {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    };
  
    const res = await fetch(url, { ...options, headers });
  
    if (res.status === 401) {
      // Token expired → clear session and redirect
      sessionStorage.removeItem("token");
      window.location.href = "/login";
      return;
    }
  
    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(errorText || "Request failed");
    }
  
    return res.json();
  };
  