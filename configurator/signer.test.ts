import { afterEach, describe, expect, test, vi } from "vitest";
import type { Runtime } from "@deployport/specular-runtime";
import { ServiceSignatureV1, SignedOperationV1 } from "../specular.js";
import { ConfigureSignatureV1, replaceRegionInRequest } from "./signer.js";

function req(url: string, headers: Record<string, string | string[]> = {}): Runtime.HTTPRequest {
    return { url, headers } as unknown as Runtime.HTTPRequest;
}

describe("replaceRegionInRequest", () => {
    test("substitutes <region> in the URL", () => {
        const r = req("https://iam.<region>.api.deployport.io/api/User/List");
        replaceRegionInRequest(r, "us-east-2");
        expect(r.url).toBe("https://iam.us-east-2.api.deployport.io/api/User/List");
    });

    test("substitutes <region> in the Host header when present", () => {
        const r = req("https://iam.<region>.api.deployport.io/api", {
            Host: "iam.<region>.api.deployport.io",
        });
        replaceRegionInRequest(r, "eu-west-1");
        expect(r.url).toBe("https://iam.eu-west-1.api.deployport.io/api");
        expect(r.headers["Host"]).toBe("iam.eu-west-1.api.deployport.io");
    });

    test("leaves URLs without the placeholder unchanged", () => {
        const r = req("https://iam.us-east-2.api.deployport.io/api");
        replaceRegionInRequest(r, "us-east-2");
        expect(r.url).toBe("https://iam.us-east-2.api.deployport.io/api");
    });
});

describe("ConfigureSignatureV1", () => {
    afterEach(() => {
        vi.useRealTimers();
    });

    test("signs the shared vector", async () => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date("2026-01-01T00:00:00Z"));
        const signature = Object.assign(Object.create(ServiceSignatureV1.prototype), { ServiceName: "machinery" });
        const headers: Record<string, string> = {};
        const submission = {
            operation: {
                name: "Get",
                annotations: [Object.create(SignedOperationV1.prototype)],
                resource: { packageUniqueName: "Machine", package: { annotations: [signature] } },
            },
            request: { method: "POST", path: "/api/Machine/Get", headers, body: '{"id":"one"}' },
        } as unknown as Runtime.Submission;

        await ConfigureSignatureV1(submission, {
            deployport: { region: "us-east-2", accessKeyID: "testkeyid1", secretAccessKey: "secretkey1" },
        });

        expect(headers["X-Dp-Date"]).toBe("20260101T000000Z");
        expect(headers["X-Dp-Region"]).toBe("us-east-2");
        expect([headers["Authorization"]].flat().join(", ")).toBe(
            "DP1-HMAC-SHA256 Credential=testkeyid1/20260101/us-east-2/machinery/dp1_request, " +
            "SignedHeaders=x-dp-content-sha256;x-dp-date;x-dp-operation;x-dp-region;x-dp-resource;x-dp-service, " +
            "Signature=4b2abd2c4630a6c9a0ade0f037e3a83495ecdc45000cdfab7df2d745fd17dedd",
        );
    });
});
