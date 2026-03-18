import PopularViewed from "@/components/recommendations/popular-viewed";
import { RecommendationsProvider } from "@/components/providers/providers";
import { NextJsNavigatorContext } from "@/lib/navigator-context-provider";
import { recommendationEngineDefinition, standaloneEngineDefinition } from "@/lib/commerce-engine";
import { defaultContext } from "@/lib/commerce-engine-config";
import { headers } from "next/headers";

export default async function Home() {
  const navigatorContext = new NextJsNavigatorContext(headers());
  standaloneEngineDefinition.setNavigatorContextProvider(() => navigatorContext);

  const items = [
    {
      productId: "sku123", // must match your catalog
      quantity: 1,
      price: 299.99,
      name: "Paddleboard X",
    },
  ];

  const recsStaticState = await recommendationEngineDefinition.fetchStaticState({
    controllers: {
      cart: { initialState: { items } },
      popularViewed: { enabled: true },
      context: {
        language: defaultContext.language,
        country: defaultContext.country,
        currency: defaultContext.currency,
        view: {
          url: "https://sports.barca.group",
        },
      },
    },
  });

  return (
    <RecommendationsProvider staticState={recsStaticState} navigatorContext={navigatorContext.marshal}>
      <PopularViewed />
    </RecommendationsProvider>
  );
}

export const dynamic = "force-dynamic";
