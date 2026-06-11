/**
 * =====================================================
 * Configuration principale du framework
 *
 * Ce fichier centralise :
 * - la configuration CodeceptJS ;
 * - le REST Helper ;
 * - le BDD Gherkin ;
 * - le reporting Allure ;
 * - les variables d'environnement.
 * =====================================================
 */

import * as dotenv from "dotenv";

dotenv.config();

export const config: CodeceptJS.MainConfig = {
  tests: "./features/*.feature",
  output: "./output",

  helpers: {
    REST: {
      endpoint: process.env.API_BASE_URL || "https://cloudrun-api-yugcnet4yq-ew.a.run.app",
      defaultHeaders: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.API_TOKEN || ""}`
      }
    }
  },

  gherkin: {
    features: "./features/*.feature",
    steps: ["./step_definitions/*.ts"]
  },

  plugins: {
    allure: {
      enabled: true,
      require: "@codeceptjs/allure-legacy"
    }
  },

  name: "hipay-order-api-tests"
};
