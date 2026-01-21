/**
 * Master Admin API 유틸리티
 * FRONTEND_MASTER_ADMIN_API_GUIDE.md 기반
 */

import { AuthManager } from './auth';

const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'}/api/v1/admin`;

// ============ Types ============

export interface Organization {
  id: number;
  name: string;
  code: string;
  description?: string;
  logo_url?: string;
  website_url?: string;
  is_active: boolean;
  admin_user_id?: number;
  email?: string;
  telegram_chat_id?: string;
  phone_number?: string;
  max_users: number;
  fee_rate: number;
  created_at: string;
  updated_at: string;
}

export interface OrganizationListItem {
  id: number;
  name: string;
  code: string;
  logo_url?: string;
  is_active: boolean;
  max_users: number;
  active_promotions_count: number;
  created_at: string;
}

export interface OrganizationStatistics {
  organization_id: number;
  organization_name: string;
  total_users: number;
  active_users: number;
  total_balance: number;
  total_transactions: number;
  total_promotions: number;
  active_promotions: number;
}

export interface PaginatedResponse<T> {
  total: number;
  page: number;
  page_size: number;
  total_pages: number;
  items: T[];
}

export interface AdminUser {
  id: number;
  username: string;
  email: string;
  role: 'master' | 'admin' | 'user';
  status: 'active' | 'inactive' | 'suspended' | 'locked' | 'pending';
  balance: number;
  organization_id: number;
  is_email_verified: boolean;
  last_login?: string;
  created_at: string;
}

// ============ Organization API ============

/**
 * 전체 조직 목록 조회
 */
export async function getAllOrganizations(params?: {
  page?: number;
  page_size?: number;
  is_active?: boolean;
  search?: string;
}): Promise<PaginatedResponse<OrganizationListItem>> {
  const queryParams = new URLSearchParams({
    page: (params?.page || 1).toString(),
    page_size: (params?.page_size || 20).toString(),
  });

  if (params?.is_active !== undefined) {
    queryParams.append('is_active', params.is_active.toString());
  }

  if (params?.search) {
    queryParams.append('search', params.search);
  }

  const response = await AuthManager.authenticatedRequest(
    `${BASE_URL}/organizations?${queryParams}`
  );

  return await response.json();
}

/**
 * 특정 조직 상세 정보 조회
 */
export async function getOrganizationDetail(organizationId: number): Promise<Organization> {
  const response = await AuthManager.authenticatedRequest(
    `${BASE_URL}/organizations/${organizationId}`
  );

  return await response.json();
}

/**
 * 조직 통계 정보 조회
 */
export async function getOrganizationStatistics(
  organizationId: number
): Promise<OrganizationStatistics> {
  const response = await AuthManager.authenticatedRequest(
    `${BASE_URL}/organizations/${organizationId}/statistics`
  );

  return await response.json();
}

/**
 * 조직에 속한 사용자 목록 조회
 */
export async function getOrganizationUsers(
  organizationId: number,
  params?: {
    page?: number;
    page_size?: number;
    status_filter?: string;
    search?: string;
  }
): Promise<PaginatedResponse<AdminUser>> {
  const queryParams = new URLSearchParams({
    page: (params?.page || 1).toString(),
    page_size: (params?.page_size || 20).toString(),
  });

  if (params?.status_filter) {
    queryParams.append('status_filter', params.status_filter);
  }

  if (params?.search) {
    queryParams.append('search', params.search);
  }

  const response = await AuthManager.authenticatedRequest(
    `${BASE_URL}/organizations/${organizationId}/users?${queryParams}`
  );

  return await response.json();
}

/**
 * 새 조직 생성
 */
export async function createOrganization(
  orgData: Partial<Organization>
): Promise<Organization> {
  const response = await AuthManager.authenticatedRequest(`${BASE_URL}/organizations`, {
    method: 'POST',
    body: JSON.stringify(orgData),
  });

  return await response.json();
}

/**
 * 조직 정보 수정
 */
export async function updateOrganization(
  organizationId: number,
  updateData: Partial<Organization>
): Promise<Organization> {
  const response = await AuthManager.authenticatedRequest(
    `${BASE_URL}/organizations/${organizationId}`,
    {
      method: 'PATCH',
      body: JSON.stringify(updateData),
    }
  );

  return await response.json();
}

// ============ User Management API ============

/**
 * 전체 사용자 목록 조회
 */
export async function getAllUsers(params?: {
  page?: number;
  page_size?: number;
  organization_id?: number;
  status_filter?: string;
  role_filter?: string;
  search?: string;
}): Promise<PaginatedResponse<AdminUser>> {
  const queryParams = new URLSearchParams({
    page: (params?.page || 1).toString(),
    page_size: (params?.page_size || 20).toString(),
  });

  if (params?.organization_id) {
    queryParams.append('organization_id', params.organization_id.toString());
  }

  if (params?.status_filter) {
    queryParams.append('status_filter', params.status_filter);
  }

  if (params?.role_filter) {
    queryParams.append('role_filter', params.role_filter);
  }

  if (params?.search) {
    queryParams.append('search', params.search);
  }

  const response = await AuthManager.authenticatedRequest(`${BASE_URL}/users?${queryParams}`);

  return await response.json();
}

/**
 * 사용자 계정 상태 변경
 */
export async function updateUserStatus(
  userId: number,
  statusData: {
    status: 'active' | 'inactive' | 'suspended' | 'locked' | 'pending';
    reason?: string;
    suspended_until?: string;
  }
): Promise<AdminUser> {
  const response = await AuthManager.authenticatedRequest(`${BASE_URL}/users/${userId}/status`, {
    method: 'PATCH',
    body: JSON.stringify(statusData),
  });

  return await response.json();
}

/**
 * 사용자 잔액 수정
 */
export async function updateUserBalance(
  userId: number,
  balanceData: {
    amount: number;
    reason: string;
  }
): Promise<AdminUser> {
  const response = await AuthManager.authenticatedRequest(`${BASE_URL}/users/${userId}/balance`, {
    method: 'PATCH',
    body: JSON.stringify(balanceData),
  });

  return await response.json();
}

/**
 * 계정 잠금 해제
 */
export async function unlockUserAccount(userId: number): Promise<{
  message: string;
  user_id: number;
  username: string;
}> {
  const response = await AuthManager.authenticatedRequest(`${BASE_URL}/users/${userId}/unlock`, {
    method: 'POST',
  });

  return await response.json();
}

/**
 * 사용자 삭제
 */
export async function deleteUser(
  userId: number,
  permanent: boolean = false
): Promise<{
  message: string;
  user_id: number;
  permanent: boolean;
}> {
  const response = await AuthManager.authenticatedRequest(
    `${BASE_URL}/users/${userId}?permanent=${permanent}`,
    {
      method: 'DELETE',
    }
  );

  return await response.json();
}
