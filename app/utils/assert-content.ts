import type { Ref } from 'vue'

// Fails the server render — and, combined with nitro.prerender.failOnError, the
// `nuxt generate` build itself — instead of silently shipping a page with
// missing required content when Strapi can't be reached.
export function assertRequiredContent<T>(
  data: Ref<T | null | undefined>,
  error: Ref<unknown>,
  label: string,
): void {
  if (!import.meta.server) return

  if (error.value || !data.value) {
    throw createError({
      statusCode: 500,
      statusMessage: `Failed to load required Strapi content: ${label}`,
      fatal: true,
    })
  }
}
