import type { Metadata } from "next";
import ModularKitchenClient from "@/components/ModularKitchenClient";

export const metadata: Metadata = {
  title: "6 Types of Modular Kitchen Design for Indian Homes | Nüform",
  description:
    "Explore L-Shaped, U-Shaped, Parallel (Galley), Straight, Open, and Island modular kitchen layouts with dimensions, pros, cons, and Indian cooking ergonomics by Nüform.",
};

export default function ModularKitchenPage() {
  return <ModularKitchenClient />;
}
