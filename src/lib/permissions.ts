export type DemoPermissionMode = "view-only" | "facilitator-edit";

export const defaultPermissionMode: DemoPermissionMode = "facilitator-edit";

export function canEditSubscriptions(mode: DemoPermissionMode) {
  return mode === "facilitator-edit";
}
