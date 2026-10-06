"use client"

import { useEffect, useState, Suspense } from "react"
import { useRouter } from "next/navigation"
import { useTranslation } from "react-i18next"
import { useSimpleToast } from "@/components/ui/simple-toast"
import { useAuth } from "@/hooks/useAuth"
import { LoginForm } from "@/components/enhanced-login-form"
import { apiClient } from "@/lib/api-client-auth"

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined")
    return undefined
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))
  if (!match)
    return undefined
  try {
    return decodeURIComponent(match[1].trim())
  }
  catch {
    return match[1].trim()
  }
}

function hasAdminSession(): boolean {
  const role = readCookie("userRole_admin")
  const email = readCookie("userEmail_admin")
  const id = readCookie("userId_admin")
  return !!(role && email && id && role === "admin")
}

function AdminLoginContent() {
  const { t } = useTranslation("common")
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [headerHeight, setHeaderHeight] = useState(80)
  const { showToast: simpleToast } = useSimpleToast()
  const { login } = useAuth("admin")

  useEffect(() => {
    const updateHeaderHeight = () => {
      setHeaderHeight(window.innerWidth >= 768 ? 100 : 80)
    }
    updateHeaderHeight()
    window.addEventListener("resize", updateHeaderHeight)
    return () => window.removeEventListener("resize", updateHeaderHeight)
  }, [])

  useEffect(() => {
    if (hasAdminSession())
      router.replace("/admin/dashboard")
  }, [router])

  const handleLogin = async (username: string, password: string) => {
    setLoading(true)
    try {
      const response = await apiClient.adminLogin({ username, password })
      if (!response.success || !response.data?.success || !response.data?.manager) {
        simpleToast(t("userNameOrPasswordError"), "error")
        return
      }

      const userData = {
        id: String(response.data.manager.id),
        email: username,
        role: "admin" as const,
        name: response.data.manager.name || "",
      }
      login(userData)
      document.cookie = "userRole_admin=admin; path=/"
      document.cookie = `userEmail_admin=${userData.email}; path=/`
      document.cookie = `userId_admin=${userData.id}; path=/`
      router.replace("/admin/dashboard")
      setTimeout(() => {
        simpleToast(t("adminLoginSuccess"), "success")
      }, 100)
    }
    catch (error) {
      console.error("[AdminLogin] Login error:", error)
      simpleToast(t("unknownError"), "error")
    }
    finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-start bg-[rgba(251,240,218,0.25)] px-4"
      style={{ minHeight: `calc(100vh - ${headerHeight}px)` }}
    >
      <div className="flex items-center justify-center w-full mt-8 mb-6">
        <h1 className="text-3xl md:text-5xl font-semibold text-sage-800 tracking-wide">
          {t("welcome")}
        </h1>
      </div>
      <div
        className="w-full max-w-[720px] rounded-3xl shadow-xl bg-[rgba(251,240,218,0.2)] flex flex-col items-center justify-center p-8 md:p-12"
        style={{
          boxShadow:
            "0 32px 96px 0 rgba(191,201,191,0.28), 0 0 120px 24px rgba(251,240,218,0.38)",
        }}
      >
        <h2 className="text-lg md:text-xl font-medium mb-6 text-sage-800">
          {t("loginSubtitle")}
        </h2>
        <div className="w-full max-w-[600px] mx-auto">
          <LoginForm onSubmit={handleLogin} loading={loading} />
        </div>
      </div>
    </div>
  )
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <AdminLoginContent />
    </Suspense>
  )
}
