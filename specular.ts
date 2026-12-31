import {
    Runtime,
    Metadata,
} from '@deployport/specular-runtime';

/** Marks an operation with digital signature authentication for id4ntity verification
*/
export class SignedOperationV1 {
}

/** Action and resource asserted against current identity permissions, can be used multiple times.
*/
export class RequiresPermission {
    /** The action, with its service
*/
    public Action: string = '';
    /** When the check runs. Absent means always
*/
    public Condition: string| null = null;
    /** The resource, with its service. Values in angle brackets are filled in on each call
*/
    public Resource: string = '';
}

/** entity ServiceSignatureV1
*/
export class ServiceSignatureV1 {
    /** serviceName parameter
*/
    public ServiceName: string = '';
}

const _pkg = new Metadata.Package(
    "deployport", 
    "corelib",
);

/** Struct metadata
*/
export const AccessDeniedErrorMeta = new Metadata.Struct(
    _pkg, 
    "AccessDeniedError", 
);
new Metadata.Property(AccessDeniedErrorMeta, "message", {
NonNullable: true,
SubType: "builtin",
Builtin: "string"
});
/** struct AccessDeniedError
*/
export interface AccessDeniedErrorProperties {
    /** message property
*/
    message : string
}
/** struct AccessDeniedError
*/
export class AccessDeniedError extends Runtime.RpcError implements AccessDeniedErrorProperties, Runtime.StructInterface {
    get __structPath(): Metadata.StructPath {
        return AccessDeniedErrorMeta.path
    }
}
AccessDeniedErrorMeta.problemInstantiate = (msg: string) => new AccessDeniedError(msg);
/** Struct metadata
*/
export const ForbiddenErrorMeta = new Metadata.Struct(
    _pkg, 
    "ForbiddenError", 
);
new Metadata.Property(ForbiddenErrorMeta, "message", {
NonNullable: true,
SubType: "builtin",
Builtin: "string"
});
/** struct ForbiddenError
*/
export interface ForbiddenErrorProperties {
    /** message property
*/
    message : string
}
/** struct ForbiddenError
*/
export class ForbiddenError extends Runtime.RpcError implements ForbiddenErrorProperties, Runtime.StructInterface {
    get __structPath(): Metadata.StructPath {
        return ForbiddenErrorMeta.path
    }
}
ForbiddenErrorMeta.problemInstantiate = (msg: string) => new ForbiddenError(msg);
/** Struct metadata
*/
export const ErrorActionMeta = new Metadata.Struct(
    _pkg, 
    "ErrorAction", 
);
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
/** A localized call-to-action surfaced alongside a problem. Title and URL
* are already resolved to a specific locale; clients render them as-is.
*/
export interface ErrorActionProperties {
    /** Optional stable identifier. Clients can key on it to apply custom
* presentation (icon, ordering) per well-known action.
*/
    id : string
    /** BCP 47 tag of the locale the title and url were resolved to. May
* differ from the caller's requested locale when a fallback was used.
*/
    locale : string| null
    /** title property
*/
    title : string
    /** url property
*/
    url : string| null
}
/** A localized call-to-action surfaced alongside a problem. Title and URL
* are already resolved to a specific locale; clients render them as-is.
*/
export interface ErrorAction extends ErrorActionProperties, Runtime.StructInterface {}
/** Struct metadata
*/
export const ThrottledErrorMeta = new Metadata.Struct(
    _pkg, 
    "ThrottledError", 
);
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
export interface ThrottledErrorProperties {
    /** Optional calls-to-action to help the caller (e.g. support, upgrade,
* docs links), ordered most-specific first. Empty when none apply.
*/
    actions : (ErrorActionProperties)[]
    /** message property
*/
    message : string
    /** Milliseconds the caller should wait before retrying.
*/
    retryAfterMs : number| null
}
/** Raised when the caller is being throttled and should retry later.
*/
export class ThrottledError extends Runtime.RpcError implements ThrottledErrorProperties, Runtime.StructInterface {
    actions : (ErrorActionProperties)[] = []
    retryAfterMs : number| null = null
    get __structPath(): Metadata.StructPath {
        return ThrottledErrorMeta.path
    }
}
ThrottledErrorMeta.problemInstantiate = (msg: string) => new ThrottledError(msg);
/** Struct metadata
*/
export const QuotaExceededErrorMeta = new Metadata.Struct(
    _pkg, 
    "QuotaExceededError", 
);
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
export interface QuotaExceededErrorProperties {
    /** Optional calls-to-action to help the caller (e.g. request an increase,
* upgrade, docs links), ordered most-specific first. Empty when none apply.
*/
    actions : (ErrorActionProperties)[]
    /** message property
*/
    message : string
}
/** Raised when a resource quota has been exceeded.
*/
export class QuotaExceededError extends Runtime.RpcError implements QuotaExceededErrorProperties, Runtime.StructInterface {
    actions : (ErrorActionProperties)[] = []
    get __structPath(): Metadata.StructPath {
        return QuotaExceededErrorMeta.path
    }
}
QuotaExceededErrorMeta.problemInstantiate = (msg: string) => new QuotaExceededError(msg);
/** Struct metadata
*/
export const PlanUpgradeRequiredErrorMeta = new Metadata.Struct(
    _pkg, 
    "PlanUpgradeRequiredError", 
);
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
export interface PlanUpgradeRequiredErrorProperties {
    /** Optional calls-to-action to help the caller (e.g. get the plan),
* ordered most-specific first. Empty when none apply.
*/
    actions : (ErrorActionProperties)[]
    /** message property
*/
    message : string
    /** The service whose plan does not include it, by its namespace.
*/
    namespace : string
}
/** Raised when the account's plan for a service does not include what was asked.
*/
export class PlanUpgradeRequiredError extends Runtime.RpcError implements PlanUpgradeRequiredErrorProperties, Runtime.StructInterface {
    actions : (ErrorActionProperties)[] = []
    namespace : string = ''
    get __structPath(): Metadata.StructPath {
        return PlanUpgradeRequiredErrorMeta.path
    }
}
PlanUpgradeRequiredErrorMeta.problemInstantiate = (msg: string) => new PlanUpgradeRequiredError(msg);

export function SpecularPackage() {
    return _pkg;
}
