'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
// TODO: 백엔드 연결 시 복원
// import { AuthManager, type User } from '@/lib/auth'

// 임시 User 타입
type User = {
  id: number
  username: string
  email: string
  role: string
  first_name?: string
  last_name?: string
  balance: number
  profile_image_url?: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// 인증이 필요없는 공개 경로
const PUBLIC_PATHS = ['/login', '/register', '/forgot-password']

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // TODO: 백엔드 연결 - 임시로 인증 체크 비활성화
  const [user, setUser] = useState<User | null>({
    id: 1,
    username: 'admin',
    email: 'admin@qtrade.com',
    role: 'ADMIN',
    first_name: '관리',
    last_name: '김',
    balance: 1000000,
    profile_image_url: undefined,
  })
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const pathname = usePathname()

  // 임시로 인증 체크 비활성화 - 초기 마운트 후 로딩 완료
  useEffect(() => {
    // 약간의 지연을 주어 초기 렌더링이 완료되도록 함
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 100)
    
    return () => clearTimeout(timer)
  }, [])

  // 나중에 실제 백엔드 연결 시 사용할 코드:
  // useEffect(() => {
  //   checkAuth()
  // }, [pathname])

  // const checkAuth = async () => {
  //   try {
  //     if (PUBLIC_PATHS.includes(pathname)) {
  //       setIsLoading(false)
  //       return
  //     }
  //
  //     if (!AuthManager.isAuthenticated()) {
  //       router.push('/login')
  //       setIsLoading(false)
  //       return
  //     }
  //
  //     const localUser = AuthManager.getLocalUser()
  //     if (localUser) {
  //       setUser(localUser)
  //     }
  //
  //     try {
  //       const currentUser = await AuthManager.getCurrentUser()
  //       setUser(currentUser)
  //       
  //       if (typeof window !== 'undefined') {
  //         localStorage.setItem('current_user', JSON.stringify(currentUser))
  //       }
  //     } catch (error) {
  //       console.error('사용자 정보 조회 실패:', error)
  //       await AuthManager.logout()
  //       router.push('/login')
  //     }
  //   } catch (error) {
  //     console.error('인증 확인 실패:', error)
  //   } finally {
  //     setIsLoading(false)
  //   }
  // }

  const login = async (username: string, password: string) => {
    // TODO: 백엔드 연결 - 임시로 항상 성공
    console.log('Login attempt:', { username, password })
    setUser({
      id: 1,
      username: username,
      email: `${username}@qtrade.com`,
      role: 'ADMIN',
      first_name: '사용',
      last_name: '홍',
      balance: 500000,
      profile_image_url: undefined,
    })
    router.push('/')

    // 나중에 실제 백엔드 연결 시 사용할 코드:
    // try {
    //   const user = await AuthManager.login(username, password)
    //   setUser(user)
    //   router.push('/')
    // } catch (error) {
    //   console.error('로그인 실패:', error)
    //   throw error
    // }
  }

  const logout = async () => {
    // TODO: 백엔드 연결 - 임시로 상태만 초기화
    setUser(null)
    router.push('/login')

    // 나중에 실제 백엤드 연결 시 사용할 코드:
    // try {
    //   await AuthManager.logout()
    //   setUser(null)
    //   router.push('/login')
    // } catch (error) {
    //   console.error('로그아웃 실패:', error)
    // }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
