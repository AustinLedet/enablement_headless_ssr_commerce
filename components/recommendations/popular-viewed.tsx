"use client";

import { usePopularViewed } from "@/lib/commerce-engine";
import ProductButtonWithImage from "../product-button-with-image";
import styles from "./popular-viewed.module.css";

export default function PopularViewed() {
  const { state, methods } = usePopularViewed();

  return (
    <div className={styles.carousel}>
      <h3 className={styles.headline}>{state.headline}</h3>
      <ul className={styles.carouselContainer}>
        {state.products.map((product) => (
          <li className={styles.productCard} key={product.ec_product_id}>
            <ProductButtonWithImage methods={methods} product={product} />
          </li>
        ))}
      </ul>
    </div>
  );
}
