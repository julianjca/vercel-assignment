import { cookies } from "next/headers";

export const SUBSCRIPTION_COOKIE = "vd_subscription";

export async function isSubscribed() {
  return (await cookies()).has(SUBSCRIPTION_COOKIE);
}
