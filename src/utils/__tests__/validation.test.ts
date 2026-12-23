import { describe, expect, it } from "vitest";
import { ADDRESS_REQUIRED_MESSAGE, validateAddress } from "@/utils/validation";

describe("validateAddress", () => {
  it("accepte une adresse complète", () => {
    expect(
      validateAddress({
        street: "Avenue du Lac 12",
        city: "Goma",
        state: "Nord-Kivu",
        zipCode: "0000",
        phoneNumber: "+243900000000",
        country: "RD Congo",
      })
    ).toBe("");
  });

  it("refuse une adresse vide", () => {
    expect(validateAddress({})).toBe(ADDRESS_REQUIRED_MESSAGE);
  });

  it("refuse chaque champ manquant", () => {
    const complete = {
      street: "Avenue du Lac 12",
      city: "Goma",
      state: "Nord-Kivu",
      zipCode: "0000",
      phoneNumber: "+243900000000",
      country: "RD Congo",
    };
    for (const field of Object.keys(complete) as (keyof typeof complete)[]) {
      expect(validateAddress({ ...complete, [field]: "" })).toBe(
        ADDRESS_REQUIRED_MESSAGE
      );
      expect(validateAddress({ ...complete, [field]: "   " })).toBe(
        ADDRESS_REQUIRED_MESSAGE
      );
    }
  });
});
