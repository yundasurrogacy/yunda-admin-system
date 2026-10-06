"use client"

import Link from "next/link"
import { useTranslation } from "react-i18next"

export default function AdminDashboardPage() {
  const { t } = useTranslation("common")
  const items = [
    { href: "/admin/parents-applications", label: t("parents_applications_title") },
    { href: "/admin/surrogates-applications", label: t("surrogates_applications_title") },
    { href: "/admin/blogs", label: t("blogs_title") },
    { href: "/admin/managers", label: t("adminManagement") },
  ]

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-semibold text-sage-800">{t("dashboard_title")}</h1>
      <div className="grid gap-4">
        {items.map(item => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-2xl bg-white/80 px-6 py-5 text-lg font-medium text-sage-800 shadow-sm transition-shadow hover:shadow-md"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  )
}
