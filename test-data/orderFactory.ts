/**
 * =====================================================
 * Factory de données de test
 *
 * Centralise la création de payloads afin d éviter
 * la duplication et les collisions entre exécutions.
 * =====================================================
 */

import { v4 as uuid } from "uuid";

export interface OrderPayload {
  amount: number;
  currency: string;
  orderReference: string;
  merchantId?: string;
  terminalId?: string;
}

export const createValidOrder = (): OrderPayload => ({
  amount: 100,
  currency: "EUR",
  orderReference: `ORDER-${uuid()}`,
  merchantId: process.env.MERCHANT_ID || "MERCHANT_001",
  terminalId: process.env.TERMINAL_ID || "TERMINAL_001"
});

export const createIdempotentOrder = (): OrderPayload => ({
  amount: 100,
  currency: "EUR",
  orderReference: `ORDER-IDEMPOTENCE-${uuid()}`,
  merchantId: process.env.MERCHANT_ID || "MERCHANT_001",
  terminalId: process.env.TERMINAL_ID || "TERMINAL_001"
});

export const createOrderWithUnknownTerminal = (): OrderPayload => ({
  amount: 100,
  currency: "EUR",
  orderReference: `ORDER-UNKNOWN-TERMINAL-${uuid()}`,
  merchantId: process.env.MERCHANT_ID || "MERCHANT_001",
  terminalId: "UNKNOWN_TERMINAL"
});
