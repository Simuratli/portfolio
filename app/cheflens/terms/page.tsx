import type { Metadata } from "next";
import LegalPage, { Contact } from "../legal-page";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "ChefLens Terms of Use",
  description:
    "Terms for using the ChefLens app: AI recipe results, food safety, accounts and Google Play subscriptions.",
  path: "/cheflens/terms",
});

export default function ChefLensTermsPage() {
  return (
    <LegalPage title="Terms of Use">
      <p>By using ChefLens you agree to these terms.</p>

      <h2>The service</h2>
      <p>
        ChefLens identifies food in photos of your fridge and writes recipe
        ideas for it with artificial intelligence (AI). Results are produced
        automatically and can be wrong or incomplete.
      </p>

      <h2>Food safety</h2>
      <p>
        Freshness hints and recipes are guidance only. AI-written recipes are
        not tested in a kitchen and may contain mistakes in ingredients, amounts
        or cooking times. Always check food yourself before eating it, cook
        meat, fish and eggs through, and check recipes for allergens and dietary
        needs. Do not rely on ChefLens to decide whether food is safe.
      </p>

      <h2>Your account</h2>
      <p>
        Keep your sign-in details private; you are responsible for activity on
        your account. You can delete your account at any time from Profile in
        the app.
      </p>

      <h2>Subscriptions</h2>
      <ul>
        <li>
          Paid plans (Plus, Pro) are monthly subscriptions bought through Google
          Play and charged to your Google Play account.
        </li>
        <li>
          They renew automatically until you cancel. You can cancel at any time
          in Google Play (Payments &amp; subscriptions); you keep access until
          the end of the period you paid for.
        </li>
        <li>
          Deleting your account does not cancel a subscription, so cancel it in
          Google Play first.
        </li>
        <li>Refunds are handled by Google Play under its refund policy.</li>
        <li>
          Plan limits are shown in the app before you buy and may change; we
          will tell you before a change applies to a subscription you already
          have.
        </li>
      </ul>

      <h2>Acceptable use</h2>
      <p>
        Don&apos;t misuse the service: no automated or bulk requests, no
        attempts to get around plan limits, and no uploading photos you
        don&apos;t have the right to share.
      </p>

      <h2>Disclaimer</h2>
      <p>
        The service is provided &quot;as is&quot;. To the extent the law
        allows, we are not liable for indirect or consequential damages arising
        from its use.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms and will change the date at the top when we
        do. Continuing to use the app means you accept the updated terms.
      </p>

      <h2>Contact</h2>
      <p>
        <Contact />
      </p>
    </LegalPage>
  );
}
