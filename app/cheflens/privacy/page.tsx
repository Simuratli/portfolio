import type { Metadata } from "next";
import LegalPage, { Contact } from "../legal-page";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "ChefLens Privacy Policy",
  description:
    "What data the ChefLens app collects, why, who it is shared with, how long it is kept and how to delete it.",
  path: "/cheflens/privacy",
});

export default function ChefLensPrivacyPage() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        ChefLens helps you find out what you can cook with what is in your
        fridge. This policy explains what we collect, why, and the choices you
        have.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>Account details:</strong>{" "}your email address and name. If you
          sign in with Google, also your Google account id and profile photo. If
          you sign up with email, your password is stored only as a one-way
          hash.
        </li>
        <li>
          <strong>Fridge photos:</strong>{" "}when you scan, the photo is sent to our
          server and on to OpenAI to identify the food in it. We do not store
          the photo.
        </li>
        <li>
          <strong>Device language:</strong>{" "}so recipes are written in your
          language.
        </li>
        <li>
          <strong>Scan results:</strong>{" "}the items found in a photo and the
          recipes suggested for them, so you can look back at past scans.
        </li>
        <li>
          <strong>Saved recipes:</strong>{" "}the recipes you choose to save.
        </li>
        <li>
          <strong>Usage counts:</strong>{" "}how many scans you made each day, to
          apply your plan&apos;s limits.
        </li>
        <li>
          <strong>Subscription status:</strong>{" "}which plan you have and when it
          renews. Payments are handled by Google Play; we never see your card
          details.
        </li>
      </ul>

      <h2>How we use it</h2>
      <p>
        Only to run the app: to sign you in, scan your fridge, suggest and save
        recipes, show your history and apply your plan. We do not sell your
        data, show ads, or use tracking or advertising SDKs.
      </p>

      <h2>Who we share it with</h2>
      <ul>
        <li>
          <strong>OpenAI</strong>{" "}receives fridge photos to identify the food in
          them, and ingredient names to write recipes (never your account
          details). Under OpenAI&apos;s API terms this data is not used to train
          its models; OpenAI may keep it for a limited time to monitor abuse.
        </li>
        <li>
          <strong>Google Play</strong>{" "}processes subscription payments, and{" "}
          <strong>RevenueCat</strong>{" "}receives the purchase together with an
          anonymous account id so we can confirm your plan.
        </li>
        <li>
          <strong>Google</strong>{" "}verifies your sign-in if you choose
          &quot;Sign in with Google&quot;.
        </li>
        <li>
          <strong>Brevo</strong>{" "}sends the verification code when you sign up
          with email, and receives only your email address for that.
        </li>
        <li>
          Our hosting and database providers store the data listed above on our
          behalf.
        </li>
      </ul>

      <h2>How long we keep it</h2>
      <ul>
        <li>Scan results: up to 365 days, then deleted automatically.</li>
        <li>Daily usage counts: 30 days.</li>
        <li>
          Account details and saved recipes: until you delete them or your
          account.
        </li>
      </ul>

      <h2>Your choices</h2>
      <p>
        You can remove saved recipes at any time, and delete your account and
        all of its data from <strong>Profile &rarr; Delete account</strong>{" "}in
        the app. You can also ask us to access, correct or delete your data by
        writing to <Contact />. See{" "}
        <a href="/cheflens/delete-account" className="link98">
          how to delete your account
        </a>
        .
      </p>

      <h2>Security</h2>
      <p>
        Data is sent over encrypted connections (HTTPS) and passwords are stored
        only as hashes.
      </p>

      <h2>Children</h2>
      <p>
        ChefLens is not directed at children under 13, and we do not knowingly
        collect their data.
      </p>

      <h2>Changes</h2>
      <p>
        We will update this page when our practices change and adjust the date
        at the top.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy: <Contact />.
      </p>
    </LegalPage>
  );
}
