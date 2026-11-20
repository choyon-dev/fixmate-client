export interface User {
  _id: string;
  name: string;
  email: string;
  role: "customer" | "technician" | "admin";
  phone?: string;
  image?: string;
  area?: string;
  address?: string;
  skills?: string[];
  bio?: string;
  hourlyRate?: number;
  isAvailable?: boolean;
  status?: "pending" | "approved" | "rejected";
  rating?: number;
  reviewCount?: number;
  completedJobs?: number;
  createdAt: string;
}

export interface Review {
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Service {
  _id: string;
  title: string;
  description: string;
  category: string;
  basePrice: number;
  estimatedDuration?: string;
  durationHours?: number;
  serviceMode: string;
  serviceArea?: string;
  image: string;
  technicianName?: string;
  technicianEmail?: string;
  technicianId?: string | { _id: string; name: string; avatar?: string; rating?: number; reviewCount?: number };
  approvalStatus?: "pending" | "approved" | "rejected";
  status?: "pending" | "approved" | "rejected";
  isAvailable: boolean;
  rating?: number;
  averageRating?: number;
  reviewCount?: number;
  reviews?: Review[];
  createdAt: string;
  updatedAt?: string;
}

export interface Booking {
  _id: string;
  customerId: string | { _id: string; name: string; email: string; phone?: string; avatar?: string };
  technicianId: string | { _id: string; name: string; email: string; phone?: string; avatar?: string };
  serviceId: string | { _id: string; title: string; image: string; basePrice: number; category: string };
  preferredDate: string;
  preferredTimeSlot: string;
  address: string;
  deviceModel: string;
  issueDescription: string;
  status: "requested" | "accepted" | "in-progress" | "completed" | "rejected" | "cancelled";
  basePrice: number;
  finalPrice?: number;
  paymentStatus: "unpaid" | "paid";
  customerNotes?: string;
  technicianNotes?: string;
  cancellationReason?: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Payment {
  _id: string;
  bookingId: string | { _id: string; deviceModel: string; preferredDate: string };
  customerId: string | { _id: string; name: string; email: string };
  technicianId: string | { _id: string; name: string };
  serviceId: string | { _id: string; title: string };
  amount: number;
  status: "succeeded" | "failed" | "pending";
  stripePaymentIntentId: string;
  paymentMethod: string;
  createdAt: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
  user?: User;
  token?: string;
  services?: Service[];
  service?: Service;
  bookings?: Booking[];
  booking?: Booking;
  payments?: Payment[];
  total?: number;
  page?: number;
  totalPages?: number;
  stats?: Record<string, unknown>;
  url?: string;
  errors?: Array<{ field: string; message: string }>;
}

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export class ApiError extends Error {
  status: number;
  errors?: Array<{ field: string; message: string }>;

  constructor(message: string, status: number, errors?: Array<{ field: string; message: string }>) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.errors = errors;
  }
}

async function request<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("fixmate_token") : null;

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const config: RequestInit = {
    ...options,
    headers,
    credentials: "include",
  };

  const response = await fetch(`${API_BASE}${endpoint}`, config);

  let data: ApiResponse<T>;
  try {
    data = await response.json();
  } catch {
    throw new ApiError(response.statusText || "Network request failed", response.status);
  }

  if (!response.ok) {
    const errorMsg = data.message || "An unexpected error occurred";
    throw new ApiError(errorMsg, response.status, data.errors);
  }

  return data as T;
}

export const api = {
  get: <T>(endpoint: string, options?: RequestInit) =>
    request<T>(endpoint, { ...options, method: "GET" }),

  post: <T>(endpoint: string, body?: unknown, options?: RequestInit) =>
    request<T>(endpoint, {
      ...options,
      method: "POST",
      body: body ? JSON.stringify(body) : undefined,
    }),

  put: <T>(endpoint: string, body?: unknown, options?: RequestInit) =>
    request<T>(endpoint, {
      ...options,
      method: "PUT",
      body: body ? JSON.stringify(body) : undefined,
    }),

  patch: <T>(endpoint: string, body?: unknown, options?: RequestInit) =>
    request<T>(endpoint, {
      ...options,
      method: "PATCH",
      body: body ? JSON.stringify(body) : undefined,
    }),

  delete: <T>(endpoint: string, options?: RequestInit) =>
    request<T>(endpoint, { ...options, method: "DELETE" }),
};

export async function uploadToImgBB(file: File): Promise<string> {
  const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY || "d0113c14a2be3e1eb3288ec9ba4eefb7";
  const formData = new FormData();
  formData.append("image", file);

  const res = await fetch(`https://api.imgbb.com/1/upload?key=${apiKey}`, {
    method: "POST",
    body: formData,
  });

  if (!res.ok) {
    throw new Error("Failed to upload image to ImgBB");
  }

  const json = await res.json();
  if (!json.success || !json.data?.url) {
    throw new Error(json.error?.message || "Invalid response from ImgBB");
  }

  return json.data.url;
}
