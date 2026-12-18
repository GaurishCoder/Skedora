export function urlBase64ToUint8Array(base64String: string): Uint8Array {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  const output = new Uint8Array(rawData.length);

  for (let i = 0; i < rawData.length; i++) {
    output[i] = rawData.charCodeAt(i);
  }

  return output;
}

export function isPushSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "serviceWorker" in navigator &&
    "PushManager" in window &&
    "Notification" in window
  );
}

export type PushVerificationResult = {
  supported: boolean;
  permission: NotificationPermission;
  isLocalSubscribed: boolean;
  isDbRegistered: boolean;
  endpoint?: string;
};

export async function checkPushAndDbStatus(): Promise<PushVerificationResult> {
  if (!isPushSupported()) {
    return {
      supported: false,
      permission: "denied",
      isLocalSubscribed: false,
      isDbRegistered: false,
    };
  }

  const permission = Notification.permission;
  if (permission !== "granted") {
    return {
      supported: true,
      permission,
      isLocalSubscribed: false,
      isDbRegistered: false,
    };
  }

  try {
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.getSubscription();
    const isLocalSubscribed = Boolean(subscription);

    let isDbRegistered = false;
    try {
      const res = await fetch("/api/push/subscribe");
      if (res.ok) {
        const data = await res.json();
        isDbRegistered = Boolean(data.isSubscribed);
      }
    } catch {
      // Network failure on check
    }

    return {
      supported: true,
      permission,
      isLocalSubscribed,
      isDbRegistered,
      endpoint: subscription?.endpoint,
    };
  } catch {
    return {
      supported: true,
      permission,
      isLocalSubscribed: false,
      isDbRegistered: false,
    };
  }
}

export async function registerPushInDb(): Promise<{
  success: boolean;
  error?: string;
  permission?: NotificationPermission;
}> {
  if (!isPushSupported()) {
    return { success: false, error: "Browser does not support Web Push notifications." };
  }

  try {
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      return {
        success: false,
        permission,
        error:
          permission === "denied"
            ? "Notifications are blocked in your browser settings. Please allow them to receive deadline reminders."
            : "Notification permission was not granted.",
      };
    }

    const registration = await navigator.serviceWorker.ready;
    let subscription = await registration.pushManager.getSubscription();

    if (!subscription) {
      const publicKey = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
      if (!publicKey) {
        return { success: false, error: "VAPID public key is not configured on the server." };
      }

      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey) as BufferSource,
      });
    }

    const response = await fetch("/api/push/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(subscription.toJSON()),
    });

    if (!response.ok) {
      const result = await response.json();
      return { success: false, error: result.error || "Failed to register subscription in database." };
    }

    window.dispatchEvent(new Event("skedora-push-enabled"));

    return { success: true, permission: "granted" };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Failed to register push reminders.",
    };
  }
}
