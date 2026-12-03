class HttpClient {
  private baseURL = (import.meta.env.VITE_PUBLIC_API_URL as string) || "http://localhost:3000/";
  private isRefreshing = false;
  private failedQueue: Array<{
    resolve: (token?: string) => void;
    reject: (err?: any) => void;
  }> = [];

  private getToken(): string | null {
    try {
      return (
        localStorage.getItem("admin_access_token") ||
        localStorage.getItem("accessToken") ||
        localStorage.getItem("adminToken") ||
        localStorage.getItem("token") ||
        null
      );
    } catch {
      return null;
    }
  }

  private setToken(token: string) {
    try {
      localStorage.setItem("admin_access_token", token);
      localStorage.setItem("accessToken", token);
      localStorage.setItem("adminToken", token);
      localStorage.setItem("token", token);
    } catch {}
  }

  private clearAuth() {
    try {
      localStorage.removeItem("admin_access_token");
      localStorage.removeItem("accessToken");
      localStorage.removeItem("adminToken");
      localStorage.removeItem("token");
      localStorage.removeItem("refreshToken");
      localStorage.removeItem("admin_user");
      sessionStorage.removeItem("adminToken");
    } catch {}
  }

  private processQueue(error: any, token: string | null = null) {
    this.failedQueue.forEach((prom) => {
      if (error) {
        prom.reject(error);
      } else {
        prom.resolve(token || undefined);
      }
    });
    this.failedQueue = [];
  }

  private async request(
    endpoint: string,
    options: RequestInit = {},
    params?: any,
    isRetry = false
  ): Promise<any> {
    const cleanEndpoint = endpoint.startsWith("/") ? endpoint.slice(1) : endpoint;
    let url = `${this.baseURL}${cleanEndpoint}`;

    if (params && typeof params === "object" && Object.keys(params).length > 0) {
      const searchParams = new URLSearchParams();
      Object.entries(params).forEach(([key, val]) => {
        if (val !== undefined && val !== null) {
          searchParams.append(key, String(val));
        }
      });
      const queryString = searchParams.toString();
      if (queryString) url += `?${queryString}`;
    }

    const token = this.getToken();
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
      ...(options.headers as Record<string, string>),
    };

    if (token) {
      headers["authorization"] = `Bearer ${token}`;
    }

    const isAuthRoute =
      /(^|\/)api\/auth\/platform\/user\/(login|refresh|verify-session-otp)/.test(endpoint) ||
      endpoint.includes("api/auth/platform/user/login") ||
      endpoint.includes("api/auth/platform/user/refresh") ||
      endpoint.includes("api/auth/platform/user/verify-session-otp");

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (response.status === 401 && !isAuthRoute && !isRetry) {
        if (this.isRefreshing) {
          return new Promise((resolve, reject) => {
            this.failedQueue.push({ resolve, reject });
          }).then(() => {
            return this.request(endpoint, options, params, true);
          });
        }

        const refreshToken = localStorage.getItem("refreshToken");
        if (!refreshToken) {
          this.clearAuth();
          return Promise.reject(new Error("No refresh token available"));
        }

        this.isRefreshing = true;

        try {
          const refreshRes = await fetch(
            `${this.baseURL}api/auth/platform/user/refresh`,
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ refreshToken }),
            }
          );

          const refreshData = await refreshRes.json();
          if (refreshRes.ok && (refreshData.accessToken || refreshData.data?.accessToken)) {
            const newToken = refreshData.accessToken || refreshData.data?.accessToken;
            this.setToken(newToken);
            if (refreshData.refreshToken || refreshData.data?.refreshToken) {
              localStorage.setItem("refreshToken", refreshData.refreshToken || refreshData.data?.refreshToken);
            }
            this.processQueue(null, newToken);
            return this.request(endpoint, options, params, true);
          } else {
            this.processQueue(refreshData, null);
            if (refreshData.code === "REFRESH_TOKEN_EXPIRED_OTP_REQUIRED" && refreshData.recovery) {
              sessionStorage.setItem("admin_otp_challenge", JSON.stringify(refreshData.recovery));
              if (window.location.pathname !== "/verify-session") {
                window.location.href = "/verify-session";
              }
            } else {
              this.clearAuth();
              if (window.location.pathname !== "/adminlogin") {
                window.location.href = "/adminlogin";
              }
            }
            throw new Error(refreshData.message || "Session expired");
          }
        } catch (refreshErr) {
          this.processQueue(refreshErr, null);
          this.clearAuth();
          throw refreshErr;
        } finally {
          this.isRefreshing = false;
        }
      }

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw { response: { status: response.status, data }, message: data?.message || "Request failed" };
      }
      return data;
    } catch (err) {
      throw err;
    }
  }

  async get(url: string, params?: any) {
    return this.request(url, { method: "GET" }, params);
  }

  async post(url: string, body?: any, params?: any) {
    return this.request(url, { method: "POST", body: body ? JSON.stringify(body) : undefined }, params);
  }

  async put(url: string, body?: any, params?: any) {
    return this.request(url, { method: "PUT", body: body ? JSON.stringify(body) : undefined }, params);
  }

  async patch(url: string, body?: any, params?: any) {
    return this.request(url, { method: "PATCH", body: body ? JSON.stringify(body) : undefined }, params);
  }

  async delete(url: string, params?: any) {
    return this.request(url, { method: "DELETE" }, params);
  }
}

export default new HttpClient();
