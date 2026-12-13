import { describe, expect, test } from "bun:test";
import { identifyVisitor, isNetworkProvider } from "./visitor-identity";

const net = (ip, org, domain = null) => ({ ip, org, isp: org, domain, city: "Stockholm", country: "Sweden" });

describe("visitor identity", () => {
  test("form contact gives person and company", () => {
    const id = identifyVisitor(["Anna@acme.se"], [], [{ email: "anna@acme.se", first_name: "Anna", last_name: "Berg", company: "Acme AB" }], []);
    expect(id.person).toBe("Anna Berg");
    expect(id.company).toBe("Acme AB");
    expect(id.basis).toBe("formulär");
  });
  test("work email domain names the company but free mail does not", () => {
    expect(identifyVisitor(["x@volvo.com"], [], [], []).company).toBe("Volvo");
    expect(identifyVisitor(["x@gmail.com"], [], [], []).company).toBeNull();
  });
  test("company network IP is a probable company, operator IP is not", () => {
    expect(identifyVisitor([], ["1.1.1.1"], [], [net("1.1.1.1", "Scania CV AB", "scania.com")]).company).toBe("Scania CV AB");
    const home = identifyVisitor([], ["2.2.2.2"], [], [net("2.2.2.2", "Telia Company AB")]);
    expect(home.company).toBeNull();
    expect(home.network).toBe("Telia Company AB");
    expect(isNetworkProvider({ org: "Amazon.com, Inc.", isp: null, domain: null })).toBe(true);
  });
});
