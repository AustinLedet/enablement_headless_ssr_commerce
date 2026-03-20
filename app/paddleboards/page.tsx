import { headers } from "next/headers";
// import { notFound } from "next/navigation";

import { listingEngineDefinition } from "@/lib/commerce-engine";
import { NextJsNavigatorContext } from "@/lib/navigator-context-provider";
import { defaultContext } from "@/lib/commerce-engine-config";

import { ListingProvider } from "@/components/providers/providers";
import FacetGenerator from "@/components/facets/facet-generator";
import ParameterManager from "@/components/parameter-manager";
import ProductList from "@/components/product-list";
import Pagination from "@/components/pagination";
import Sort from "@/components/sort";

// import StandaloneSearchBox from "@/components/standalone-search-box";
export default async function Listing() {
  const navigatorContext = new NextJsNavigatorContext(headers());
  listingEngineDefinition.setNavigatorContextProvider(() => navigatorContext);

  const staticState = await listingEngineDefinition.fetchStaticState({
    controllers: {
      cart: { initialState: {} },
      context: {
        language: defaultContext.language,
        country: defaultContext.country,
        currency: defaultContext.currency,
        view: {
          url: `/paddleboards`,
        },
      },
      parameterManager: {},
    },
  });

  return (
    <ListingProvider staticState={staticState} navigatorContext={navigatorContext.marshal}>
      <ParameterManager url={navigatorContext.location} />
      <div style={{ display: "flex", flexDirection: "row" }}>
        <div style={{ flex: 1 }}>
          <FacetGenerator />
        </div>

        <div style={{ flex: 2 }}>
          <Sort />
          <div style={{ marginBottom: "2rem" }} />
          <ProductList />
          <Pagination />
        </div>
      </div>
    </ListingProvider>
  );
}
