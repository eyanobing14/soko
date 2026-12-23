export interface AddressFields {
  street?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  phoneNumber?: string;
  country?: string;
}

export const ADDRESS_REQUIRED_MESSAGE =
  "Veuillez remplir tous les champs : rue, ville, État, code postal, téléphone et pays.";

export const validateAddress = (address: AddressFields): string => {
  if (
    !address.street?.trim() ||
    !address.city?.trim() ||
    !address.state?.trim() ||
    !address.zipCode?.trim() ||
    !address.phoneNumber?.trim() ||
    !address.country?.trim()
  ) {
    return ADDRESS_REQUIRED_MESSAGE;
  }
  return "";
};
