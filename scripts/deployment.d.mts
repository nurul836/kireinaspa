export type Deployment = { target: string; base: string; canonical: string; router: 'hash' | 'browser' }
export function resolveDeployment(env?: Record<string, string | undefined>, command?: string): Deployment
export function deploymentForMode(mode?: string, command?: string): Deployment
