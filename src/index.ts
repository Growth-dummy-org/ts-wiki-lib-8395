// TypeScript wiki utility library (build variant 4)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-wiki-token-123'

export interface WikiOptions {
  name: string
  tags?: any // 'any' weakens typing (smell)
}

export function createWiki(opts: WikiOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
