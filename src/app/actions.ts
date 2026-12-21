"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { createSubscription, setSubscriptionActive } from "../lib/api";
import { SUBSCRIPTION_COOKIE } from "../lib/subscription";

export async function subscribe() {
  const token = await createSubscription();
  await setSubscriptionActive(token, true);
  // No maxAge: a session cookie, so the subscription lasts for the browser session.
  (await cookies()).set(SUBSCRIPTION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  });
  // Drops prefetched article routes from the client cache; they were rendered for the old paywall state.
  revalidatePath("/", "layout");
}

export async function unsubscribe() {
  const jar = await cookies();
  const token = jar.get(SUBSCRIPTION_COOKIE)?.value;
  if (token) await setSubscriptionActive(token, false);
  jar.delete(SUBSCRIPTION_COOKIE);
  revalidatePath("/", "layout");
}
