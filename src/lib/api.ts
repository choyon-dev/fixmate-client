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
  slug?: string;
  serviceAreas?: string[];
  verification?: { status: "unverified" | "verified"; verifiedAt?: string | null };
  availability?: Availability;
  createdAt: string;
}

export interface Availability {
  days: Array<{ value: number; label: string; short: string }>;
  startHour: number;
  endHour: number;
  hours: string;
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
  slug?: string;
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
  technician?: TechnicianProfile;
  areas?: string[];
  maxFinalAmount?: number;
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

export type BookingStatus = "requested" | "accepted" | "rejected" | "in-progress" | "completed" | "cancelled";

export interface BookingStatusChange {
  status: BookingStatus;
  changedAt: string;
  changedBy: string;
}

export interface BookingReview {
  rating: number;
  comment?: string;
  createdAt: string;
}

export interface Booking {
  _id: string;
  serviceId: string;
  serviceTitle: string;
  serviceImage: string;
  category: string;
  basePrice: number;
  technicianName: string;
  technicianEmail: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  preferredDate: string;
  problemDescription: string;
  status: BookingStatus;
  finalAmount?: number;
  maxFinalAmount?: number;
  paymentStatus: "unpaid" | "paid";
  statusHistory: BookingStatusChange[];
  review?: BookingReview;
  createdAt: string;
  updatedAt?: string;
}

export interface Payment {
  _id: string;
  bookingId: string;
  serviceTitle: string;
  customerName: string;
  customerEmail: string;
  technicianName: string;
  technicianEmail: string;
  amount: number;
  currency?: string;
  transactionId: string;
  stripeSessionId: string;
  paymentStatus: "paid";
  paidAt?: string;
  createdAt: string;
}

export interface TechnicianProfile {
  name: string;
  slug?: string | null;
  verified?: boolean;
  image?: string;
  area?: string;
  bio?: string;
  completedJobs?: number;
  averageRating?: number;
  reviewCount?: number;
  memberSince?: string | null;
  availability?: Availability;
}

export interface AreaOption {
  value: string;
  label: string;
}

export interface TechnicianSummary {
  slug: string;
  name: string;
  image: string;
  areas: AreaOption[];
  verified: boolean;
  averageRating: number;
  reviewCount: number;
  updatedAt?: string;
}

export interface TechnicianPublicProfile {
  slug: string;
  name: string;
  image: string;
  bio: string;
  areas: AreaOption[];
  memberSince: string;
  verified: boolean;
  verifiedAt: string | null;
  availability: Availability;
  categories: Array<{ value: string; slug: string; label: string; icon: string }>;
  stats: {
    completedJobs: number;
    activeJobs: number;
    acceptanceRate: number | null;
    decidedRequests: number;
    repeatCustomers: number;
    lastActiveAt: string | null;
    averageRating: number;
    reviewCount: number;
    ratingBreakdown: Array<{ stars: number; count: number }>;
    responseHours: number | null;
    activeServices: number;
    priceRange: { min: number; max: number } | null;
  };
}

export interface ReviewPage {
  total: number;
  page: number;
  totalPages: number;
  stars: number | null;
  reviews: TechnicianReview[];
}

export interface AppNotification {
  _id: string;
  type: string;
  title: string;
  body: string;
  link: string;
  readAt: string | null;
  createdAt: string;
}

export interface ReportOptions {
  reasons: Array<{ value: string; label: string }>;
  statuses: Array<{ value: string; label: string }>;
  maxDetails: number;
}

export interface AdminReport {
  _id: string;
  targetType: "service" | "technician";
  serviceId: string | null;
  serviceTitle: string;
  technicianName: string;
  technicianSlug: string | null;
  reason: string;
  reasonLabel: string;
  details: string;
  reporterName: string;
  reporterEmail: string;
  status: "open" | "resolved" | "dismissed";
  resolutionNote: string;
  resolvedAt: string | null;
  createdAt: string;
}

export interface AdminCategory {
  value: string;
  slug: string;
  label: string;
  description: string;
  icon: string;
  defaultImage: string;
  featureImage?: string;
  order: number;
  active: boolean;
  services: { total: number; approved: number; pending: number; rejected: number; available: number };
  bookings: number;
}

export interface TechnicianReview {
  customerName: string;
  rating: number;
  comment: string;
  serviceTitle: string;
  serviceSlug: string | null;
  createdAt: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  error?: string;
  data?: T;
  user?: User;
  users?: User[];
  token?: string;
  services?: Service[];
  service?: Service;
  bookings?: Booking[];
  booking?: Booking;
  payments?: Payment[];
  payment?: Payment;
  review?: BookingReview;
  alreadyProcessed?: boolean;
  total?: number;
  totalRevenue?: number;
  page?: number;
  totalPages?: number;
  stats?: Record<string, unknown>;
  url?: string;
  errors?: Array<{ field: string; message: string }>;
  [key: string]: unknown;
}

export const BROWSER_API_BASE = "/api";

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
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  const config: RequestInit = {
    ...options,
    headers,
    credentials: "include",
  };

  const response = await fetch(`${BROWSER_API_BASE}${endpoint}`, config);

  let data: ApiResponse<T>;
  try {
    data = await response.json();
  } catch {
    throw new ApiError(response.statusText || "Network request failed", response.status);
  }

  if (!response.ok) {
    const errorMsg = data.error || data.message || "Something went wrong. Please try again.";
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
  const apiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
  if (!apiKey) {
    throw new Error("Image upload is not configured");
  }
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
