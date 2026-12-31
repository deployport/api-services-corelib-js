import { Runtime, Metadata, } from '@deployport/specular-runtime';
/** Marks an operation with digital signature authentication for id4ntity verification
*/
export class SignedOperationV1 {
}
/** Action and resource asserted against current identity permissions, can be used multiple times.
*/
export class RequiresPermission {
    /** The action, with its service
*/
    Action = '';
    /** When the check runs. Absent means always
*/
    Condition = null;
    /** The resource, with its service. Values in angle brackets are filled in on each call
*/
    Resource = '';
}
/** entity ServiceSignatureV1
*/
export class ServiceSignatureV1 {
    /** serviceName parameter
*/
    ServiceName = '';
}
const _pkg = new Metadata.Package("deployport", "corelib");
/** Struct metadata
*/
export const AccessDeniedErrorMeta = new Metadata.Struct(_pkg, "AccessDeniedError");
new Metadata.Property(AccessDeniedErrorMeta, "message", {
    NonNullable: true,
    SubType: "builtin",
    Builtin: "string"
});
/** struct AccessDeniedError
*/
export class AccessDeniedError extends Runtime.RpcError {
    get __structPath() {
        return AccessDeniedErrorMeta.path;
    }
}
AccessDeniedErrorMeta.problemInstantiate = (msg) => new AccessDeniedError(msg);
/** Struct metadata
*/
export const ForbiddenErrorMeta = new Metadata.Struct(_pkg, "ForbiddenError");
new Metadata.Property(ForbiddenErrorMeta, "message", {
    NonNullable: true,
    SubType: "builtin",
    Builtin: "string"
});
/** struct ForbiddenError
*/
export class ForbiddenError extends Runtime.RpcError {
    get __structPath() {
        return ForbiddenErrorMeta.path;
    }
}
ForbiddenErrorMeta.problemInstantiate = (msg) => new ForbiddenError(msg);
/** Struct metadata
*/
export const ErrorActionMeta = new Metadata.Struct(_pkg, "ErrorAction");
new Metadata.Property(ErrorActionMeta, "id", {
    NonNullable: true,
    SubType: "builtin",
    Builtin: "string"
});
new Metadata.Property(ErrorActionMeta, "locale", {
    NonNullable: false,
    SubType: "builtin",
    Builtin: "string"
});
new Metadata.Property(ErrorActionMeta, "title", {
    NonNullable: true,
    SubType: "builtin",
    Builtin: "string"
});
new Metadata.Property(ErrorActionMeta, "url", {
    NonNullable: false,
    SubType: "builtin",
    Builtin: "string"
});
/** Struct metadata
*/
export const ThrottledErrorMeta = new Metadata.Struct(_pkg, "ThrottledError");
new Metadata.Property(ThrottledErrorMeta, "actions", {
    NonNullable: true,
    SubType: "array",
    Item: {
        NonNullable: true,
        SubType: "userDefined",
        Type: SpecularPackage().requireTypeByName("ErrorAction")
    }
});
new Metadata.Property(ThrottledErrorMeta, "message", {
    NonNullable: true,
    SubType: "builtin",
    Builtin: "string"
});
new Metadata.Property(ThrottledErrorMeta, "retryAfterMs", {
    NonNullable: false,
    SubType: "builtin",
    Builtin: "int64"
});
/** Raised when the caller is being throttled and should retry later.
*/
export class ThrottledError extends Runtime.RpcError {
    actions = [];
    retryAfterMs = null;
    get __structPath() {
        return ThrottledErrorMeta.path;
    }
}
ThrottledErrorMeta.problemInstantiate = (msg) => new ThrottledError(msg);
/** Struct metadata
*/
export const QuotaExceededErrorMeta = new Metadata.Struct(_pkg, "QuotaExceededError");
new Metadata.Property(QuotaExceededErrorMeta, "actions", {
    NonNullable: true,
    SubType: "array",
    Item: {
        NonNullable: true,
        SubType: "userDefined",
        Type: SpecularPackage().requireTypeByName("ErrorAction")
    }
});
new Metadata.Property(QuotaExceededErrorMeta, "message", {
    NonNullable: true,
    SubType: "builtin",
    Builtin: "string"
});
/** Raised when a resource quota has been exceeded.
*/
export class QuotaExceededError extends Runtime.RpcError {
    actions = [];
    get __structPath() {
        return QuotaExceededErrorMeta.path;
    }
}
QuotaExceededErrorMeta.problemInstantiate = (msg) => new QuotaExceededError(msg);
/** Struct metadata
*/
export const PlanUpgradeRequiredErrorMeta = new Metadata.Struct(_pkg, "PlanUpgradeRequiredError");
new Metadata.Property(PlanUpgradeRequiredErrorMeta, "actions", {
    NonNullable: true,
    SubType: "array",
    Item: {
        NonNullable: true,
        SubType: "userDefined",
        Type: SpecularPackage().requireTypeByName("ErrorAction")
    }
});
new Metadata.Property(PlanUpgradeRequiredErrorMeta, "message", {
    NonNullable: true,
    SubType: "builtin",
    Builtin: "string"
});
new Metadata.Property(PlanUpgradeRequiredErrorMeta, "namespace", {
    NonNullable: true,
    SubType: "builtin",
    Builtin: "string"
});
/** Raised when the account's plan for a service does not include what was asked.
*/
export class PlanUpgradeRequiredError extends Runtime.RpcError {
    actions = [];
    namespace = '';
    get __structPath() {
        return PlanUpgradeRequiredErrorMeta.path;
    }
}
PlanUpgradeRequiredErrorMeta.problemInstantiate = (msg) => new PlanUpgradeRequiredError(msg);
export function SpecularPackage() {
    return _pkg;
}
