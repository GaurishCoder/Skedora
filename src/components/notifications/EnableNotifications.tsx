"use client";

import { useEffect, useState } from "react";
import { Bell, BellRing, Loader2 } from "lucide-react";
import {
  checkPushAndDbStatus,
  isPushSupported,
  registerPushInDb,
} from "@/lib/push-client";

type PushState = "unknown" | "off" | "on" | "denied" | "unsupported";

type EnableNotificationsProps = {
  variant?: string;
};

export default function EnableNotifications(_props?: EnableNotificationsProps) {
  const [pushState, setPushState] = useState<PushState>("unknown");
  const [working, setWorking] = useState(false);

  // Sync push status on mount and when changed
  useEffect(() => {
    let cancelled = false;

    async function syncStatus() {
      if (!isPushSupported()) {
        if (!cancelled) setPushState("unsupported");
        return;
      }

      const status = await checkPushAndDbStatus();
      if (cancelled) return;

      if (!status.supported) {
        setPushState("unsupported");
      } else if (status.permission === "denied") {
        setPushState("denied");
      } else if (status.isLocalSubscribed) {
        setPushState("on");
      } else {
        setPushState("off");
      }
    }

    function onEnabled() {
      setPushState("on");
    }

    void syncStatus();
    window.addEventListener("skedora-push-enabled", onEnabled);

    return () => {
      cancelled = true;
      window.removeEventListener("skedora-push-enabled", onEnabled);
    };
  }, []);

  // Direct toggle on/off
  async function handleToggle() {
    if (working) return;
    setWorking(true);

    try {
      if (!isPushSupported()) {
        alert("This browser does not support Web Push notifications.");
        setWorking(false);
        return;
      }

      // If currently ON -> Turn it OFF
      if (pushState === "on") {
        const registration = await navigator.serviceWorker.ready;
        const subscription = await registration.pushManager.getSubscription();

        if (subscription) {
          // Delete from database
          await fetch("/api/push/subscribe", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ endpoint: subscription.endpoint }),
          });

          // Unsubscribe locally
          await subscription.unsubscribe();
        } else {
          await fetch("/api/push/subscribe", { method: "DELETE" });
        }

        setPushState("off");
      } else {
        // If currently OFF or not granted -> Show browser notification window & turn ON
        const result = await registerPushInDb();

        if (!result.success) {
          if (result.permission === "denied") {
            setPushState("denied");
            alert(
              "Notifications are blocked in your browser settings. Please allow notifications for this site to receive reminders."
            );
          } else {
            setPushState("off");
            if (result.error) alert(result.error);
          }
          setWorking(false);
          return;
        }

        setPushState("on");

        // Fire browser notification window
        try {
          const registration = await navigator.serviceWorker.ready;
          registration.showNotification("Skedora Reminders Active", {
            body: "You will receive automated alerts at your work deadline and cutoff time.",
            icon: "/favicon.ico",
          });
        } catch {
          // Fallback
        }
      }
    } catch (err) {
      console.error("Toggle notification error:", err);
    } finally {
      setWorking(false);
    }
  }

  const isOn = pushState === "on";

  return (
    <button
      type="button"
      onClick={handleToggle}
      disabled={working || pushState === "unsupported"}
      aria-label={isOn ? "Turn off deadline reminders" : "Turn on deadline reminders"}
      title={
        pushState === "unsupported"
          ? "Browser does not support notifications"
          : pushState === "denied"
            ? "Notifications blocked in browser settings (Click to check)"
            : isOn
              ? "Reminders are ON (Click to turn OFF)"
              : "Reminders are OFF (Click to turn ON)"
      }
      className={`inline-flex min-h-9 items-center gap-2 rounded-xl px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
        isOn
          ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 hover:bg-emerald-100"
          : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-indigo-50 hover:text-indigo-700 hover:ring-indigo-200"
      } disabled:opacity-60 disabled:cursor-not-allowed`}
    >
      {working ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-600" />
      ) : isOn ? (
        <BellRing className="h-3.5 w-3.5 text-emerald-600 animate-soft-pulse" />
      ) : (
        <Bell className="h-3.5 w-3.5 text-slate-500" />
      )}
      <span className="hidden sm:inline">
        {working ? "Updating..." : isOn ? "Reminders On" : "Enable Reminders"}
      </span>
    </button>
  );
}
