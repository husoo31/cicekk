import { expect, type APIRequestContext } from "@playwright/test"

export const TEST_PIN = "4826"

export async function unlockWithPin(request: APIRequestContext) {
  const response = await request.post("/api/unlock", {
    data: { pin: TEST_PIN },
  })
  expect(response.status()).toBe(204)
}
