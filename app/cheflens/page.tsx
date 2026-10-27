import LegalPage, { Contact } from "./legal-page";

export const metadata = {
  title: "ChefLens: AI Fridge Recipes",
  description:
    "Snap a photo of your fridge and get recipes you can cook with what you already have.",
};

export default function ChefLensPage() {
  return (
    <LegalPage title="Snap your fridge, get recipes">
      <p>
        ChefLens is an Android app that finds the food in a photo of your fridge
        and suggests recipes you can cook with what you already have. Pick a few
        ingredients or scan the whole fridge, get step-by-step recipes, save
        your favourites and level up as you cook.
      </p>

      <h2>Get the app</h2>
      <p>
        ChefLens is available on{" "}
        <a
          href="https://play.google.com/store/apps/details?id=com.cheflens.app"
          target="_blank"
          rel="noopener noreferrer"
          className="text-gray-900 underline"
        >
          Google Play
        </a>
        .
      </p>

      <h2>Your data</h2>
      <p>
        Read how ChefLens handles your data in the{" "}
        <a href="/cheflens/privacy" className="text-gray-900 underline">
          Privacy Policy
        </a>
        , and the rules for using the app in the{" "}
        <a href="/cheflens/terms" className="text-gray-900 underline">
          Terms of Use
        </a>
        .
      </p>

      <h2>Contact</h2>
      <p>
        <Contact />
      </p>
    </LegalPage>
  );
}
