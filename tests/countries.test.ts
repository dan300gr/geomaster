import { describe, expect, it } from "vitest";
import { countries, validateCountries } from "@/data/countries";

describe("dataset de países", () => {
  it("contiene los 52 registros válidos del temario", () => {
    expect(countries).toHaveLength(52);
    expect(validateCountries(countries)).toBe(true);
  });

  it("mantiene IDs e ISO únicos", () => {
    expect(new Set(countries.map((country) => country.id)).size).toBe(countries.length);
    expect(new Set(countries.map((country) => country.iso2)).size).toBe(countries.length);
  });

  it("rechaza registros duplicados", () => {
    expect(() => validateCountries([...countries, countries[0]])).toThrow();
  });
});
