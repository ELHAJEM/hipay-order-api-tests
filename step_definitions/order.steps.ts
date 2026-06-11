/**
 * =====================================================
 * Step Definitions - API Order HiPay
 *
 * Ce fichier relie les scénarios Gherkin en français
 * à l implémentation TypeScript.
 * =====================================================
 */

import {
  createValidOrder,
  createIdempotentOrder,
  OrderPayload
} from "../test-data/orderFactory";
import { orderService } from "../services/OrderService";
import { validateOrderSchema } from "../helpers/schemaValidator";
import { attachToReport } from "../helpers/allureHelper";

const { I } = inject();

let orderPayload: OrderPayload;
let response: any;
let firstResponse: any;
let secondResponse: any;

Given("un marchand authentifié valide", async () => {
  I.say("Le marchand est authentifié via la variable API_TOKEN.");
});

Given("un terminal actif existe", async () => {
  I.say("Le terminal est configuré via la variable TERMINAL_ID.");
});

Given("une requête de paiement valide", async () => {
  orderPayload = createValidOrder();
  attachToReport("Payload - requête valide", orderPayload);
});

Given("une requête idempotente valide", async () => {
  orderPayload = createIdempotentOrder();
  attachToReport("Payload - requête idempotente", orderPayload);
});

When("le marchand soumet la commande", async () => {
  response = await orderService.createOrder(orderPayload);
  attachToReport("Réponse API", response?.data || response);
});

When("la commande est soumise sans authentification", async () => {
  response = await orderService.createOrderWithoutAuth(orderPayload);
  attachToReport("Réponse sans authentification", response?.data || response);
});

When("la même commande est soumise deux fois", async () => {
  const result = await orderService.createDuplicateOrder(orderPayload);
  firstResponse = result.firstResponse;
  secondResponse = result.secondResponse;
  attachToReport("Première réponse idempotence", firstResponse?.data || firstResponse);
  attachToReport("Deuxième réponse idempotence", secondResponse?.data || secondResponse);
});

Then("l API retourne le code HTTP 201", async () => {
  I.seeResponseCodeIs(201);
});

Then("l API retourne le code HTTP 401", async () => {
  I.seeResponseCodeIs(401);
});

Then("un identifiant de transaction est retourné", async () => {
  I.seeResponseContainsKeys(["transactionId"]);
});

Then("le statut de la transaction est AUTHORIZED", async () => {
  I.seeResponseContainsJson({ status: "AUTHORIZED" });
});

Then("le montant retourné correspond à la requête", async () => {
  I.seeResponseContainsJson({ amount: orderPayload.amount });
});

Then("la devise retournée correspond à la requête", async () => {
  I.seeResponseContainsJson({ currency: orderPayload.currency });
});

Then("aucune transaction n est créée", async () => {
  I.dontSeeResponseContainsKeys(["transactionId"]);
});

Then("la réponse respecte le contrat API", async () => {
  validateOrderSchema(response?.data || response);
});

Then("une seule transaction doit exister", async () => {
  const firstTransactionId = firstResponse?.data?.transactionId;
  const secondTransactionId = secondResponse?.data?.transactionId;

  if (firstTransactionId && secondTransactionId && firstTransactionId !== secondTransactionId) {
    throw new Error(
      "Échec de l idempotence : deux identifiants de transaction différents ont été créés."
    );
  }

  if (!secondTransactionId) {
    I.say("La seconde requête a été rejetée ou traitée comme une requête déjà existante.");
  }
});
