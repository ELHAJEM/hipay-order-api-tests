/**
 * =====================================================
 * Service API Order
 *
 * Cette classe centralise les appels HTTP vers l API Order.
 * Les Step Definitions restent ainsi lisibles et orientées métier.
 * =====================================================
 */

const { I } = inject();

export class OrderService {
  private readonly endpoint = "/v1/connector/order";

  async createOrder(payload: object) {
    return I.sendPostRequest(this.endpoint, payload);
  }

  async createOrderWithoutAuth(payload: object) {
    return I.sendPostRequest(this.endpoint, payload, {
      Authorization: ""
    });
  }

  async createOrderWithHeaders(payload: object, headers: object) {
    return I.sendPostRequest(this.endpoint, payload, headers);
  }

  async createDuplicateOrder(payload: object) {
    const firstResponse = await this.createOrder(payload);
    const secondResponse = await this.createOrder(payload);

    return {
      firstResponse,
      secondResponse
    };
  }
}

export const orderService = new OrderService();
