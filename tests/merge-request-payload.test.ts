import { toParams, toQueryString } from '../src/merge-request-payload.js'

import { describe, it, expect } from 'vitest'

const baseData = {
  sourceBranch: 'feature/login',
  targetBranch: 'main',
  title: 'Add login',
  description: 'Adds the login flow',
  removeSourceBranch: true,
  squash: false,
  assigneeId: '42',
  reviewersId: '7,8',
  labels: 'bug,ui',
}

describe('toParams', () => {
  it('should map every field to its GitLab parameter name', () => {
    expect(toParams(baseData)).toEqual({
      source_branch: 'feature/login',
      target_branch: 'main',
      title: 'Add login',
      description: 'Adds the login flow',
      remove_source_branch: 'true',
      squash: 'false',
      assignee_id: '42',
      reviewer_ids: '7,8',
      labels: 'bug,ui',
    })
  })

  it('should serialize booleans as "true"/"false" strings', () => {
    const params = toParams({
      ...baseData,
      removeSourceBranch: false,
      squash: true,
    })

    expect(params.remove_source_branch).toBe('false')
    expect(params.squash).toBe('true')
  })
})

describe('toQueryString', () => {
  it('should return the full expected query string for simple values', () => {
    expect(
      toQueryString({
        sourceBranch: '123',
        targetBranch: '123',
        title: '123',
        description: '123',
        removeSourceBranch: true,
        squash: true,
        assigneeId: '123',
        reviewersId: '123,123',
        labels: '123,123',
      }),
    ).toEqual(
      'source_branch=123&target_branch=123&title=123&description=123&remove_source_branch=true&squash=true&assignee_id=123&reviewer_ids=123%2C123&labels=123%2C123',
    )
  })

  it('should encode special characters so they cannot corrupt the query string', () => {
    const queryString = toQueryString({
      ...baseData,
      title: 'fix a&b #3',
      description: 'x=1&y=2 100%',
    })

    expect(queryString).toContain('title=fix%20a%26b%20%233')
    expect(queryString).toContain('description=x%3D1%26y%3D2%20100%25')
  })

  it('should encode branch slashes and id-list commas', () => {
    const queryString = toQueryString(baseData)

    expect(queryString).toContain('source_branch=feature%2Flogin')
    expect(queryString).toContain('reviewer_ids=7%2C8')
    expect(queryString).toContain('labels=bug%2Cui')
  })

  it('should round-trip through URLSearchParams back to the original values', () => {
    const queryString = toQueryString({
      ...baseData,
      title: 'fix a&b #3',
      description: 'x=1&y=2',
    })

    const parsed = new URLSearchParams(queryString)

    expect(parsed.get('source_branch')).toBe('feature/login')
    expect(parsed.get('title')).toBe('fix a&b #3')
    expect(parsed.get('description')).toBe('x=1&y=2')
    expect(parsed.get('reviewer_ids')).toBe('7,8')
    expect(parsed.get('remove_source_branch')).toBe('true')
  })
})
