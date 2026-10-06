"use client"

import { useTranslation } from "react-i18next"
import { FolderOpen, HeartPulse, Shield, UserCircle } from "lucide-react"

export function getAdminSidebarConfig() {
  const { t } = useTranslation("common")
  return [
    {
      items: [
        { label: t("parents_applications_title"), href: "/admin/parents-applications", icon: UserCircle },
        { label: t("surrogates_applications_title"), href: "/admin/surrogates-applications", icon: HeartPulse },
        { label: t("blogs_title"), href: "/admin/blogs", icon: FolderOpen },
        { label: t("adminManagement"), href: "/admin/managers", icon: Shield },
      ],
    },
  ]
}

export const adminSidebarConfig = getAdminSidebarConfig
