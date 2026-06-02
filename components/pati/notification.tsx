"use client";

import { useStore } from "@/lib/store-context";

export function Notification() {
  const { notification } = useStore();
  if (!notification) return null;

  const couleur =
    notification.type === "error"
      ? "bg-red-500"
      : notification.type === "warning"
        ? "bg-yellow-500"
        : "bg-green-600";

  return (
    <div
      className={`fixed top-4 right-4 z-[60] px-6 py-3 rounded-lg shadow-lg text-white transition-all duration-300 ${couleur}`}
      role="status"
    >
      {notification.message}
    </div>
  );
}
