import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader/PageHeader";
import ShopFilter from "@/components/ShopFilter/ShopFilter";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop | HIM Prakriti",
  description: "The full HIM Prakriti collection — raw honeys, syrups, and heritage preserves from the Himalayas.",
};

export default function ShopPage() {
  return (
    <>
      <PageHeader
        eyebrow="The Collection"
        title="Pure By Nature"
        description="Each jar a small homage to the place it came from — slowly gathered, never adulterated, always traceable to a single Himalayan source."
      />

      <section className="shop-section">
        <div className="container">
          <ShopFilter products={products} />
        </div>
      </section>

      <style>{`
        .shop-section {
          padding: 6rem 0 8rem;
          background-color: var(--ivory);
          position: relative;
          overflow: hidden;
        }
        .shop-section::before {
          content: '';
          position: absolute; inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23C8933A' stroke-width='0.4' opacity='0.08'%3E%3Ccircle cx='40' cy='40' r='12'/%3E%3Cellipse cx='40' cy='22' rx='5' ry='17'/%3E%3Cellipse cx='40' cy='58' rx='5' ry='17'/%3E%3Cellipse cx='22' cy='40' rx='17' ry='5'/%3E%3Cellipse cx='58' cy='40' rx='17' ry='5'/%3E%3C/g%3E%3C/svg%3E");
          pointer-events: none;
        }

        @media (max-width: 768px) {
          .shop-section { padding: 4rem 0 5.5rem; }
        }
        @media (max-width: 480px) {
          .shop-section { padding: 3rem 0 4.5rem; }
        }
      `}</style>
    </>
  );
}
