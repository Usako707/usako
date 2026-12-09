import { test } from "node:test";
import assert from "node:assert/strict";
import { estPageAdmin, estPageSansMesure } from "./site";

test("pages admin reconnues, connexion comprise", () => {
  for (const p of ["/admin", "/admin/login", "/admin/clients/3"]) {
    assert.equal(estPageAdmin(p), true, p);
    assert.equal(estPageSansMesure(p), true, p);
  }
  for (const p of ["/", "/offres", "/administratif", "/contact"]) {
    assert.equal(estPageAdmin(p), false, p);
  }
  assert.equal(estPageSansMesure("/paiement"), true);
  assert.equal(estPageAdmin("/paiement"), false);
});
