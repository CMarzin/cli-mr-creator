/**
 * Merge request payload module
 *
 * Owns the conversion from a merge request spec to the query string sent to
 * the GitLab API: parameter naming, boolean serialization and URL-encoding
 * all live here, behind a small interface.
 */

/**
 * Types
 */

type MergeRequestData = {
  sourceBranch: string
  targetBranch: string
  title: string
  description: string
  removeSourceBranch: boolean
  squash: boolean
  assigneeId: string
  reviewersId: string
  labels: string
}

/**
 * Convert a merge request spec to GitLab query parameters
 *
 * @param data - The merge request data
 * @returns The parameters as a record of string values
 * @example
 *  toParams({ ...data, squash: true })
 *  // { source_branch: '...', ..., squash: 'true', ... }
 */
function toParams(data: MergeRequestData): Record<string, string> {
  return {
    source_branch: data.sourceBranch,
    target_branch: data.targetBranch,
    title: data.title,
    description: data.description,
    remove_source_branch: String(data.removeSourceBranch),
    squash: String(data.squash),
    assignee_id: data.assigneeId,
    reviewer_ids: data.reviewersId,
    labels: data.labels,
  }
}

/**
 * Serialize a merge request spec as a URL-encoded query string
 *
 * @description Every key and value is encoded, so titles or descriptions
 * containing `&`, `=`, `#` or spaces cannot corrupt the query string.
 *
 * @param data - The merge request data
 * @returns The encoded query string
 * @example
 *  toQueryString({ ...data, title: 'fix a&b #3' })
 *  // '...&title=fix%20a%26b%20%233&...'
 */
function toQueryString(data: MergeRequestData): string {
  return Object.entries(toParams(data))
    .map(
      ([key, value]) =>
        `${encodeURIComponent(key)}=${encodeURIComponent(value)}`,
    )
    .join('&')
}

export type { MergeRequestData }

export { toParams, toQueryString }
