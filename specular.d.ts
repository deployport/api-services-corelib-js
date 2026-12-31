import { Runtime, Metadata } from '@deployport/specular-runtime';
/** Marks an operation with digital signature authentication for id4ntity verification
*/
export declare class SignedOperationV1 {
}
/** Action and resource asserted against current identity permissions, can be used multiple times.
*/
export declare class RequiresPermission {
    /** The action, with its service
*/
    Action: string;
    /** When the check runs. Absent means always
*/
    Condition: string | null;
    /** The resource, with its service. Values in angle brackets are filled in on each call
*/
    Resource: string;
}
/** entity ServiceSignatureV1
*/
export declare class ServiceSignatureV1 {
    /** serviceName parameter
*/
    ServiceName: string;
}
/** Struct metadata
*/
export declare const AccessDeniedErrorMeta: Metadata.Struct;
/** struct AccessDeniedError
*/
export interface AccessDeniedErrorProperties {
    /** message property
*/
    message: string;
}
/** struct AccessDeniedError
*/
export declare class AccessDeniedError extends Runtime.RpcError implements AccessDeniedErrorProperties, Runtime.StructInterface {
    get __structPath(): Metadata.StructPath;
}
/** Struct metadata
*/
export declare const ForbiddenErrorMeta: Metadata.Struct;
/** struct ForbiddenError
*/
export interface ForbiddenErrorProperties {
    /** message property
*/
    message: string;
}
/** struct ForbiddenError
*/
export declare class ForbiddenError extends Runtime.RpcError implements ForbiddenErrorProperties, Runtime.StructInterface {
    get __structPath(): Metadata.StructPath;
}
/** Struct metadata
*/
export declare const ErrorActionMeta: Metadata.Struct;
/** A localized call-to-action surfaced alongside a problem. Title and URL
* are already resolved to a specific locale; clients render them as-is.
*/
export interface ErrorActionProperties {
    /** Optional stable identifier. Clients can key on it to apply custom
* presentation (icon, ordering) per well-known action.
*/
    id: string;
    /** BCP 47 tag of the locale the title and url were resolved to. May
* differ from the caller's requested locale when a fallback was used.
*/
    locale: string | null;
    /** title property
*/
    title: string;
    /** url property
*/
    url: string | null;
}
/** A localized call-to-action surfaced alongside a problem. Title and URL
* are already resolved to a specific locale; clients render them as-is.
*/
export interface ErrorAction extends ErrorActionProperties, Runtime.StructInterface {
}
/** Struct metadata
*/
export declare const ThrottledErrorMeta: Metadata.Struct;
/** Raised when the caller is being throttled and should retry later.
*/
export interface ThrottledErrorProperties {
    /** Optional calls-to-action to help the caller (e.g. support, upgrade,
* docs links), ordered most-specific first. Empty when none apply.
*/
    actions: (ErrorActionProperties)[];
    /** message property
*/
    message: string;
    /** Milliseconds the caller should wait before retrying.
*/
    retryAfterMs: number | null;
}
/** Raised when the caller is being throttled and should retry later.
*/
export declare class ThrottledError extends Runtime.RpcError implements ThrottledErrorProperties, Runtime.StructInterface {
    actions: (ErrorActionProperties)[];
    retryAfterMs: number | null;
    get __structPath(): Metadata.StructPath;
}
/** Struct metadata
*/
export declare const QuotaExceededErrorMeta: Metadata.Struct;
/** Raised when a resource quota has been exceeded.
*/
export interface QuotaExceededErrorProperties {
    /** Optional calls-to-action to help the caller (e.g. request an increase,
* upgrade, docs links), ordered most-specific first. Empty when none apply.
*/
    actions: (ErrorActionProperties)[];
    /** message property
*/
    message: string;
}
/** Raised when a resource quota has been exceeded.
*/
export declare class QuotaExceededError extends Runtime.RpcError implements QuotaExceededErrorProperties, Runtime.StructInterface {
    actions: (ErrorActionProperties)[];
    get __structPath(): Metadata.StructPath;
}
/** Struct metadata
*/
export declare const PlanUpgradeRequiredErrorMeta: Metadata.Struct;
/** Raised when the account's plan for a service does not include what was asked.
*/
export interface PlanUpgradeRequiredErrorProperties {
    /** Optional calls-to-action to help the caller (e.g. get the plan),
* ordered most-specific first. Empty when none apply.
*/
    actions: (ErrorActionProperties)[];
    /** message property
*/
    message: string;
    /** The service whose plan does not include it, by its namespace.
*/
    namespace: string;
}
/** Raised when the account's plan for a service does not include what was asked.
*/
export declare class PlanUpgradeRequiredError extends Runtime.RpcError implements PlanUpgradeRequiredErrorProperties, Runtime.StructInterface {
    actions: (ErrorActionProperties)[];
    namespace: string;
    get __structPath(): Metadata.StructPath;
}
export declare function SpecularPackage(): Metadata.Package;
