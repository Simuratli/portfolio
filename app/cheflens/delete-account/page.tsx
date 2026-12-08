import type { Metadata } from "next";
import LegalPage, { Contact } from "../legal-page";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Delete your ChefLens account",
  description:
    "How to delete your ChefLens account and its data, in the app or by email, and what gets deleted.",
  path: "/cheflens/delete-account",
});

export default function ChefLensDeleteAccountPage() {
  return (
    <LegalPage title="Delete your account">
      <p>You can delete your ChefLens account and its data at any time.</p>

      <h2>In the app</h2>
      <ol>
        <li>Open ChefLens and sign in.</li>
        <li>
          Go to the <strong>Profile</strong>{" "}tab.
        </li>
        <li>
          Tap <strong>Delete account</strong>{" "}and confirm.
        </li>
      </ol>

      <h2>Without the app</h2>
      <p>
        Email <Contact /> from the address you signed up with and ask us to
        delete your account. We will delete it within 30 days and confirm by
        email.
      </p>

      <h2>What is deleted</h2>
      <p>
        Your account details, scan history, saved recipes and usage counts are
        deleted permanently. This cannot be undone.
      </p>

      <h2>Subscriptions</h2>
      <p>
        Deleting your account does not cancel a Google Play subscription.
        Cancel it first in the Google Play app under{" "}
        <strong>Payments &amp; subscriptions &rarr; Subscriptions</strong>.
      </p>
    </LegalPage>
  );
}
