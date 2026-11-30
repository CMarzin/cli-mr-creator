# CLI MR Creator

A terminal CLI that creates a GitLab merge request for the current local branch, prompting for the target branch, assignee, reviewers and labels.

## Language

**Merge request**:
The GitLab merge request created from the current local branch.
_Avoid_: MR payload, pull request

**Merge request payload**:
The set of values sent to GitLab when creating a merge request — branches, title, description, flags, assignee, reviewers, labels — serialized as URL-encoded query parameters.
_Avoid_: params string, form data, request body
