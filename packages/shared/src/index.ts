/**
 * Shared frontend-facing types.
 *
 * Keep these contracts aligned with the Spring Boot OpenAPI specification.
 * Generate types from OpenAPI once the first real business API is defined.
 */

export interface ApiError {
  code: string;
  message: string;
  correlationId?: string;
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface ProductSummary {
  id: string;
  sku: string;
  name: string;
  description?: string;
  imageUrl?: string;
  price: number;
  available: boolean;
}
