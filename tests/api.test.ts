import {
  getProjectUrl,
  getGroupsMembersUrl,
  getMergeRequestUrl,
  getLabelUrl,
} from '../src/api.js'

import { describe, it, expect } from 'vitest'

describe('getProjectUrl', () => {
  it('should return the correct url', () => {
    expect(getProjectUrl('123')).toEqual('projects/123')
  })
})

describe('getGroupsMembersUrl', () => {
  it('should return the correct url', () => {
    expect(getGroupsMembersUrl('123')).toEqual(
      'groups/123/members?per_page=100',
    )
  })
})

describe('getMergeRequestUrl', () => {
  it('should return the correct url', () => {
    expect(getMergeRequestUrl('123')).toEqual('projects/123/merge_requests')
  })
})

describe('getLabelUrl', () => {
  it('should return the correct url', () => {
    expect(getLabelUrl('123')).toEqual('projects/123/labels')
  })
})
