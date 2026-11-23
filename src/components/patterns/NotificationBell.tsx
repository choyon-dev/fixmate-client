"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { api, type AppNotification } from "@/lib/api";
import { useDismissableLayer } from "@/lib/useDismissableLayer";
import { cn, formatDate } from "@/lib/utils";

const POLL_MS = 60_000;

export function NotificationBell() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const close = useCallback(() => setIsOpen(false), []);
  const layerRef = useDismissableLayer<HTMLDivElement>({ isOpen, onClose: close });

  const refresh = useCallback(
    () =>
      api
        .get<{ notifications: AppNotification[]; unreadCount: number }>("/notifications")
        .then((data) => {
          setNotifications(data.notifications);
          setUnreadCount(data.unreadCount);
        })
        .catch(() => undefined),
    []
  );

  useEffect(() => {
    refresh();
    const timer = setInterval(refresh, POLL_MS);
    return () => clearInterval(timer);
  }, [refresh]);

  const markRead = (notification: AppNotification) => {
    if (notification.readAt) return;
    setNotifications((current) => current.map((item) => (item._id === notification._id ? { ...item, readAt: new Date().toISOString() } : item)));
    setUnreadCount((count) => Math.max(0, count - 1));
    api.patch(`/notifications/${notification._id}/read`).catch(() => undefined);
  };

  const markAllRead = () => {
    setNotifications((current) => current.map((item) => ({ ...item, readAt: item.readAt ?? new Date().toISOString() })));
    setUnreadCount(0);
    api.patch("/notifications/read-all").catch(() => undefined);
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label={unreadCount ? `Notifications, ${unreadCount} unread` : "Notifications"}
        className="relative inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-sunken hover:text-ink"
      >
        <Bell className="size-5" aria-hidden />
        {unreadCount > 0 && (
          <span aria-hidden className="absolute right-1 top-1 inline-flex min-w-4.5 items-center justify-center rounded-full bg-red px-1 text-[0.6875rem] font-bold leading-4.5 text-on-red">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          ref={layerRef}
          role="dialog"
          aria-label="Notifications"
          className="absolute right-0 top-12 z-50 flex max-h-[28rem] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-card border border-line bg-surface shadow-lift"
        >
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
            <h2 className="font-head text-h3 font-bold text-ink">Notifications</h2>
            {unreadCount > 0 && (
              <Button variant="ghost" size="sm" onClick={markAllRead}>
                Mark all read
              </Button>
            )}
          </div>
          {notifications.length === 0 ? (
            <p className="px-4 py-8 text-center text-small text-muted">Nothing yet. Updates about your jobs will show up here.</p>
          ) : (
            <ul className="flex flex-col divide-y divide-line overflow-y-auto">
              {notifications.map((notification) => {
                const content = (
                  <>
                    <span className="flex items-start justify-between gap-3">
                      <span className="text-small font-semibold text-ink">{notification.title}</span>
                      {!notification.readAt && <span aria-label="Unread" className="mt-1.5 size-2 shrink-0 rounded-full bg-brand" />}
                    </span>
                    {notification.body && <span className="text-caption text-muted">{notification.body}</span>}
                    <span className="text-caption text-muted">{formatDate(notification.createdAt)}</span>
                  </>
                );
                const itemClass = cn("flex flex-col gap-1 px-4 py-3 text-left transition-colors hover:bg-sunken", !notification.readAt && "bg-brand-soft/40");
                return (
                  <li key={notification._id}>
                    {notification.link ? (
                      <Link
                        href={notification.link}
                        className={itemClass}
                        onClick={() => {
                          markRead(notification);
                          close();
                        }}
                      >
                        {content}
                      </Link>
                    ) : (
                      <button type="button" className={cn(itemClass, "w-full")} onClick={() => markRead(notification)}>
                        {content}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
