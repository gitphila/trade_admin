/**
 * 인증 관리 유틸리티
 * FRONTEND_AUTH_API_GUIDE.md 기반
 */

const TOKEN_KEY = 'access_token';
const USER_KEY = 'current_user';
const BASE_URL = `${process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000'}/api/v1/auth`;

export interface User {
  id: number;
  email: string;
  username: string;
  organization_id: number;
  balance: number;
  margin_used: number;
  is_email_verified: boolean;
  role: 'master' | 'admin' | 'user';
  status: 'active' | 'inactive' | 'suspended' | 'locked' | 'pending';
  region: 'ko' | 'en';
  first_name?: string;
  last_name?: string;
  phone_number?: string;
  profile_image_url?: string;
  timezone?: string;
  total_deposited: number;
  total_withdrawn: number;
  last_login?: string;
  created_at: string;
  updated_at: string;
}

export interface LoginResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export class AuthManager {
  /**
   * 로그인
   */
  static async login(username: string, password: string): Promise<User> {
    try {
      const response = await fetch(`${BASE_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || '로그인에 실패했습니다.');
      }

      const tokenData: LoginResponse = await response.json();
      
      // 토큰 저장
      if (typeof window !== 'undefined') {
        localStorage.setItem(TOKEN_KEY, tokenData.access_token);
      }
      
      // 사용자 정보 가져오기
      const user = await this.getCurrentUser();
      if (typeof window !== 'undefined') {
        localStorage.setItem(USER_KEY, JSON.stringify(user));
      }
      
      return user;
    } catch (error) {
      console.error('❌ 로그인 실패:', error);
      throw error;
    }
  }

  /**
   * 로그아웃
   */
  static async logout(): Promise<void> {
    const token = this.getToken();
    
    if (token) {
      try {
        await fetch(`${BASE_URL}/logout`, {
          method: 'POST',
          headers: { 'Authorization': `Bearer ${token}` },
        });
      } catch (error) {
        console.error('로그아웃 요청 실패:', error);
      }
    }
    
    // 로컬 데이터 삭제
    if (typeof window !== 'undefined') {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
    }
  }

  /**
   * 현재 사용자 정보 조회
   */
  static async getCurrentUser(): Promise<User> {
    const response = await this.authenticatedRequest(`${BASE_URL}/me`);
    return await response.json();
  }

  /**
   * 인증된 API 요청
   */
  static async authenticatedRequest(url: string, options: RequestInit = {}): Promise<Response> {
    const token = this.getToken();
    
    if (!token) {
      throw new Error('로그인이 필요합니다.');
    }
    
    const response = await fetch(url, {
      ...options,
      headers: {
        ...options.headers,
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });
    
    // 401 에러 처리 (토큰 만료)
    if (response.status === 401) {
      await this.logout();
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
      throw new Error('세션이 만료되었습니다.');
    }
    
    return response;
  }

  /**
   * 토큰 가져오기
   */
  static getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(TOKEN_KEY);
  }

  /**
   * 로그인 여부 확인
   */
  static isAuthenticated(): boolean {
    return !!this.getToken();
  }

  /**
   * 로컬 사용자 정보 가져오기
   */
  static getLocalUser(): User | null {
    if (typeof window === 'undefined') return null;
    const userStr = localStorage.getItem(USER_KEY);
    return userStr ? JSON.parse(userStr) : null;
  }

  /**
   * 언어/지역 설정 변경
   */
  static async updateRegion(region: 'ko' | 'en'): Promise<void> {
    const token = this.getToken();
    
    const response = await fetch(`${BASE_URL}/me/region`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ region }),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail);
    }
    
    // 로컬 사용자 정보 업데이트
    const user = this.getLocalUser();
    if (user && typeof window !== 'undefined') {
      user.region = region;
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    }
  }

  /**
   * 비밀번호 변경
   */
  static async changePassword(currentPassword: string, newPassword: string): Promise<void> {
    const token = this.getToken();
    
    const response = await fetch(`${BASE_URL}/me/password`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        current_password: currentPassword,
        new_password: newPassword,
      }),
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail);
    }
    
    // 비밀번호 변경 후 자동 로그아웃
    await this.logout();
  }
}
