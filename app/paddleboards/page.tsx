// import ContextDropdown from "@/components/context-dropdown";
import FacetGenerator from "@/components/facets/facet-generator";
import Pagination from "@/components/pagination";
import ParameterManager from "@/components/parameter-manager";
import ProductList from "@/components/product-list";
import { ListingProvider } from "@/components/providers/providers";
import Sort from "@/components/sort";
// import StandaloneSearchBox from "@/components/standalone-search-box";
import { listingEngineDefinition } from "@/lib/commerce-engine";
import { NextJsNavigatorContext } from "@/lib/navigator-context-provider";
import { defaultContext } from "@/lib/commerce-engine-config";
import { buildParameterSerializer } from "@coveo/headless-react/ssr-commerce";
import { headers } from "next/headers";
// import { notFound } from "next/navigation";

export default async function Listing({
  params,
  searchParams,
}: {
  params: { category: string };
  searchParams: Promise<URLSearchParams>;
}) {
  const { category } = params;

  const navigatorContext = new NextJsNavigatorContext(headers());
  listingEngineDefinition.setNavigatorContextProvider(() => navigatorContext);

  const { deserialize } = buildParameterSerializer();
  const parameters = deserialize(await searchParams);

  const items: never[] = [];

  const staticState = await listingEngineDefinition.fetchStaticState({
    controllers: {
      cart: { initialState: { items } },
      context: {
        language: defaultContext.language,
        country: defaultContext.country,
        currency: defaultContext.currency,
        view: {
          url: `https://sports.barca.group/${category}`,
        },
      },
      parameterManager: { initialState: { parameters } },
    },
  });

  return (
    <ListingProvider staticState={staticState} navigatorContext={navigatorContext.marshal}>
      <ParameterManager url={navigatorContext.location} />
      {/* <ContextDropdown useCase="listing" /> */}
      <div style={{ display: "flex", flexDirection: "row" }}>
        <div style={{ flex: 1 }}>
          <FacetGenerator />
        </div>

        <div style={{ flex: 2 }}>
          <Sort />
          <ProductList />
          <Pagination />
        </div>
      </div>
    </ListingProvider>
  );
}
