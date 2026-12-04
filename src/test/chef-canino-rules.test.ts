import { describe, expect, it } from "vitest";

import { COMMERCIAL_CONFIG, SAMPLE_RECIPES } from "@/data/chef-canino-content";

const FORBIDDEN_INGREDIENTS = [
  "cebola",
  "alho",
  "uva",
  "passa",
  "chocolate",
  "xilitol",
  "macadâmia",
  "macadamia",
  "osso cozido",
  "ossos cozidos",
];

describe("Chef Canino content and pre-publish guardrails", () => {
  it("keeps sample recipes free of toxic ingredients and requires veterinary portion guidance", () => {
    expect(SAMPLE_RECIPES.length).toBeGreaterThanOrEqual(3);

    for (const recipe of SAMPLE_RECIPES) {
      const combinedIngredients = recipe.ingredients.join(" ").toLowerCase();
      for (const forbidden of FORBIDDEN_INGREDIENTS) {
        expect(combinedIngredients).not.toContain(forbidden);
      }
      expect(recipe.portionNote.toLowerCase()).toContain("orientação veterinária");
    }
  });

  it("keeps checkout placeholder, unconfigured price, and guarantee hidden until confirmed", () => {
    expect(COMMERCIAL_CONFIG.priceConfigured).toBe(false);
    expect(COMMERCIAL_CONFIG.checkoutUrl).toBe("#oferta");
    expect(COMMERCIAL_CONFIG.showGuaranteeSection).toBe(false);
  });
});