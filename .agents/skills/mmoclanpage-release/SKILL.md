---
name: mmoclanpage-release
description: Prepare an approved Git Flow release or hotfix and hand off a specific tagged version for manual Pages publication; use when a user requests a version of this project.
metadata:
  author: "OscarDevCPP"
  version: "1.0.0"
---

# Prepare a Project Version

## Purpose and Scope

Propose and, only with explicit approval, prepare a SemVer version with Git Flow AVH 1.12.3 and publish its exact Git refs. Communicate with the user and write release notes in Spanish. The human alone starts the Pages workflow. This skill does not itself authorize Git mutations, remote access or deployment.

## When to Use It

Use for a requested release or hotfix of this project, not ordinary development or a request to deploy an arbitrary ref. Follow the project workflow before modifying files. Do not use the Actions handoff for a tagged deployment until the newer workflow with a required tag input and verified tagged-SHA build has been implemented, reviewed and is present on remote main. The older workflow deploys main, not the supplied tag; a link alone does not make it safe.

## Before You Start

- Establish the user's authorization, repository, remote, clean worktree and index, AVH version and configuration, branch tips, all active release/hotfix branches, relevant hooks and their effects. In this project start hooks write a version and commit it; inspect current hooks rather than assuming they remain unchanged. Stop for unexpected hooks, active release/hotfix, dirty or ambiguous state, conflicts, or an unsupported configuration. Never disable or bypass hooks.
- With authorized read-only remote access, establish current remote main, develop and tags, including collisions; local remote-tracking refs and absence of local tags do not prove remote state. Stop if local and remote state diverge or cannot be established safely. Record immutable object IDs and recheck them and tag absence before mutations and publication; stop on drift or changes after approval, and seek a new decision. Do not force, delete remote refs, or use `-D`.
- Determine the latest applicable existing version tag by SemVer and reachability, not timestamps alone. Inspect tags reachable from each candidate and establish the baseline with the user when ancestry or latest version is ambiguous. Compare each candidate's changes since that baseline separately from the differences exclusive to either branch; identify common and exclusive commits and their actual content. Identical branch tips may still contain changes since the tag. If no tag exists, explicitly propose an initial version and its scope from the available history; do not invent a previous release. If there are no changes to release, report that and do not start a release or hotfix.
- Explain observable impact on the public contract, including API and URLs where relevant, not merely commit counts. Propose MAJOR for incompatible public changes, MINOR for backward-compatible functionality, PATCH for backward-compatible fixes, taking the initial/pre-1.0 policy to the user where uncertain. Use exactly numeric MAJOR.MINOR.PATCH without a prefix. Verify proposed tag is absent both locally and remotely.
- Select a proposal from the actual changes since the baseline and branch differences, not branch names alone: if unreleased changes exist only on main, propose a hotfix from main; if only on develop, propose a release from develop. If tips are identical or all unreleased changes are common, do not infer urgency; propose a normal release from develop when its scope is clear. All proposals remain subject to explicit approval.
- If both branches have exclusive changes, present the choice of an isolated hotfix from main first versus a release from develop including both sets. A standard release finishes by merging the release branch into main: the tagged main commit includes changes already reachable from main as well as the approved release branch changes. Do not require main to be an ancestor of the release branch before that merge. Show the exact included and excluded scope in the Spanish notes and explain the integration needed for each option; obtain the human's explicit decision, never silently choose or merge. Stop on disagreement, conflict or ref drift and seek a decision. A standard hotfix backmerges into develop but does not update an active release branch. Stop for an active release rather than assuming it is updated. If the resulting candidate cannot contain the approved scope, ask for a decision rather than manufacturing ancestry.
- Present the precise baseline and pinned candidate SHAs, branch type and base, expected hook effects, version, commands and affected refs, integration and remote publication plan, and formatted Spanish notes covering the selected changes. Obtain explicit approval of the complete version, notes and plan before `start`, since start itself mutates files and commits. Changes to approved inputs require renewed approval.

## Release Notes Format

Write the approved notes in Spanish as plain text. Start with `Black Talon [URSS] — versión MAJOR.MINOR.PATCH`, substituting the exact numeric tag without a prefix. Follow with one or two sentences summarizing the release's impact. For an initial release, describe the initial scope rather than implying a comparison with an earlier version.

Use only relevant plain-text sections, such as `Novedades`, `Mejoras y correcciones`, `Cambios incompatibles`, `Publicación` or `Cambios internos`. Omit empty sections and do not invent changes. Group concrete action-verb bullets by impact rather than listing commits; distinguish public changes from process or internal changes. Begin every bullet with a lowercase English action verb followed by a colon, such as `add:`, `fix:`, `improve:`, `update:`, or `remove:`; write the actual change description in Spanish. For incompatible changes, explain their impact and migration or status when applicable. Mention publication only when informative and do not claim deployment without observed evidence.

Do not begin any note line with `#` or another marker Git may treat as a comment. In the observed 1.0.0 release, AVH `finish -f` stripped an initial Markdown heading despite using a file; exact message verification detected it, and only the local tag was corrected before publication. This format reduces that risk but does not replace the exact approved-message verification.

Illustrative template; replace all placeholders and omit irrelevant sections:

```text
Black Talon [URSS] — versión MAJOR.MINOR.PATCH

[Resumen de una o dos frases sobre el impacto del corte.]

Novedades
- add: [Describe una novedad concreta y su impacto.]

Mejoras y correcciones
- fix: [Explica una mejora o corrección concreta.]
```

## Procedure

1. Recheck all pinned local and remote refs, hooks, cleanliness, branch state and tag absence immediately before acting. Stop on any unexpected change. Start the approved release from develop with `git flow release start VERSION`, or the approved hotfix from main with `git flow hotfix start VERSION`. Check the resulting branch, version commit and hook effects against the plan; stop on any difference.
2. Save the exact approved Spanish notes as a local file outside tracked project changes. Immediately before finish, verify directly on the approved remote that the exact matching release or hotfix branch is absent; stop if it exists or its absence cannot be established. AVH can delete that remote branch by default even without `-p`. Verify that effective AVH finish configuration and hooks cannot push or otherwise mutate remote refs; stop if they can. Finish using the corresponding AVH command, e.g. `git flow release finish -f NOTES_FILE VERSION` or `git flow hotfix finish -f NOTES_FILE VERSION`. `-f` supplies the annotated tag message; normal finish deletes the integrated local branch. Do not use keep flags, `-p` (it pushes all tags), force, or bypass hooks. Stop on conflicts, unexpected hooks or effects; do not resolve material conflicts without a decision. Inspect the installed AVH command and configured hooks before execution if behavior differs from the pinned version.
3. Verify the annotated tag object, exact approved message and peeled commit, expected merge ancestry and main/develop tips, hook effects, local release or hotfix branch removal and clean state. Confirm the tag points to the intended main release commit, and verify remote refs and collision absence again. If any check fails, stop without pushing or claiming success.
4. Only under the approved publication plan, push precisely main, develop and the exact tag without force, using one atomic push if supported, for example `git push --atomic origin refs/heads/main:refs/heads/main refs/heads/develop:refs/heads/develop refs/tags/VERSION:refs/tags/VERSION` with the approved remote and literal version substituted. If atomic push is unavailable or rejected, stop; do not fall back to partial writes without a new decision. Verify all three remote refs and tag object/peeled commit after push. Report partial or uncertain outcomes honestly and stop for reconciliation.
5. Once the newer tag-verifying workflow is confirmed on remote main, give the user the repository's Actions URL, the exact tag and instructions to select `main` and enter that tag in the required text field. Only the human dispatches it. Do not start Actions or change repository Settings or infrastructure. Clearly distinguish a prepared and pushed version from a deployment.

## Outcome and Verification

Report the baseline, included/excluded changes, approved version and notes, local and remote ref verification, and any stopped or uncertain action. Walk through first-version, no-change, same-tip-with-post-tag-changes, main-only, develop-only and divergent scenarios before execution; confirm reachability and expected effects in each. Static reasoning is not a live release or deployment test. Never claim publication or deployment without the corresponding observed evidence.
