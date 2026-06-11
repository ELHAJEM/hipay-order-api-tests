/**
 * =====================================================
 * Validation du contrat API avec AJV
 * =====================================================
 */

import Ajv from "ajv";
import orderSchema from "../schemas/orderResponse.schema.json";

const ajv = new Ajv();
const validate = ajv.compile(orderSchema);

export const validateOrderSchema = (responseBody: object): boolean => {
  const isValid = validate(responseBody);

  if (!isValid) {
    throw new Error(
      `Validation du contrat API échouée : ${JSON.stringify(validate.errors)}`
    );
  }

  return true;
};
