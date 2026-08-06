#!/usr/bin/env bash
# Archived change-specific verification resource; run from anywhere in this repository.
set -euo pipefail

root_dir=$(git rev-parse --show-toplevel)
cd "$root_dir"

require_text() {
  local file=$1
  local text=$2
  rg -F -q -- "$text" "$file" || {
    echo "missing contract text in $file: $text" >&2
    exit 1
  }
}

reject_text() {
  local file=$1
  local text=$2
  if rg -F -q -- "$text" "$file"; then
    echo "stale contract text in $file: $text" >&2
    exit 1
  fi
}

has_text() {
  rg -F -q -- "$2" "$1"
}

check_human_default() {
  local file=$1
  has_text "$file" 'Human entry uses context-integrated Stage 1 in the presiding context' &&
    has_text "$file" 'unless that same' &&
    has_text "$file" 'explicitly requests isolated, fresh, or sub-agent review' &&
    ! has_text "$file" 'Human entry uses isolated read-only Stage 1 by default'
}

check_plan_review_detection() {
  local file=$1
  for text in 'objective' 'item' 'identity/link' 'sequence' 'dependency' \
    'lifecycle status' 'inter-item' 'boundaries' 'later-item' 'relationship' \
    '`update now`' '`defer/skip`'; do
    has_text "$file" "$text" || return 1
  done
}

check_mutation_roadmap_boundary() {
  local file=$1
  has_text "$file" 'does not assess or disposition roadmap' &&
    ! has_text "$file" 'recommend Roadmap Develop and ask' &&
    ! has_text "$file" 'detects the roadmap-layer effect'
}

review=.openspec-kit/standards/review-and-response.md
roadmaps=.openspec-kit/standards/roadmaps.md
operations=.openspec-kit/standards/operations-and-handoffs.md

require_text "$review" 'review-entry provenance (`automatic` or `human`)'
require_text "$review" 'remembered session history cannot establish'
require_text "$review" '**New:** the target has no prior review baseline.'
require_text "$review" '**Bounded:** every changed surface and direct effect is known'
require_text "$review" '**Effectively new:** replacement-level reframing'
require_text "$review" '**Unbounded:** scope, authority, effects, or evidence dependencies'
require_text "$review" 'Human entry uses context-integrated Stage 1 in the presiding context'
require_text "$review" 'exception dispatches exactly one isolated read-only Stage 1.'
require_text "$review" 'It grants no roadmap, plan, delivery, acceptance, or'
require_text "$review" 'Automatic Roadmap and Plan Review stays context-integrated for Verification.'
require_text "$review" 'Automatic Change Review uses isolated Stage 1 for `new` or `effectively new`'
require_text "$review" '`unbounded` coverage stops for Governance requalification without dispatch.'
require_text "$review" 'Context-integrated Stage 1 is still complete and proportionate.'
require_text "$review" 'do not expose it as a'
require_text "$review" 'user-facing budget.'
require_text "$review" 'Stage 2 — assess, decide, and route'
check_human_default "$review" || {
  echo 'human-entry default/exception relationship is invalid' >&2
  exit 1
}

for skill in roadmap-develop plan-review change-review; do
  file=".agents/skills/$skill/SKILL.md"
  require_text "$file" '`automatic`'
  require_text "$file" '`human`'
  require_text "$file" 'context-integrated'
  require_text "$file" 'isolated/fresh/sub-agent'
  require_text "$file" 'review-only authority'
done

require_text .agents/skills/roadmap-develop/SKILL.md 'Feedback, Direction, comments, or direct invocation'
require_text .agents/skills/plan-review/SKILL.md 'Feedback, Direction, comments, or a review request'
require_text .agents/skills/change-review/SKILL.md 'Feedback, Direction, comments, or a review request'
require_text .agents/skills/roadmap-develop/SKILL.md 'automatic `new`/`effectively new` higher-rigor review'
require_text .agents/skills/plan-review/SKILL.md 'automatic `new`/`effectively new` Focused, Deep, or'
require_text .agents/skills/change-review/SKILL.md 'Automatic `new` or'
require_text .agents/skills/change-review/SKILL.md '`bounded` correction or revision stays context-integrated.'

require_text "$roadmaps" 'Before initiation, the roadmap item is canonical'
require_text "$roadmaps" 'change-layer detail back into the roadmap.'
require_text "$roadmaps" '`update now` or `defer/skip`'
require_text .agents/skills/change-initiate/SKILL.md 'Do not synchronize that detail back into the'
require_text .agents/skills/change-update/SKILL.md 'do not'
require_text .agents/skills/change-update/SKILL.md 'bundle a roadmap edit to mirror it.'
check_mutation_roadmap_boundary .agents/skills/change-initiate/SKILL.md || {
  echo 'Change Initiate improperly owns roadmap-impact assessment' >&2
  exit 1
}
check_mutation_roadmap_boundary .agents/skills/change-update/SKILL.md || {
  echo 'Change Update improperly owns roadmap-impact assessment' >&2
  exit 1
}
check_plan_review_detection "$review" || {
  echo 'shared review standard omits a canonical roadmap-layer factor' >&2
  exit 1
}
require_text .agents/skills/plan-review/SKILL.md "apply the shared review standard's"
require_text .agents/skills/plan-review/SKILL.md 'roadmap alignment and response-impact procedure'
require_text .agents/skills/change-initiate/SKILL.md 'shared review standard'
require_text .agents/skills/change-update/SKILL.md 'shared review'
require_text "$review" 'identifies current'
require_text "$review" 'impact assessment, including roadmap impact'
require_text .agents/skills/plan-review/SKILL.md 'Do not require detailed plan wording'
require_text "$operations" 'amends the same working commit'
require_text "$operations" 'never create one commit per correction.'

reject_text .agents/skills/change-initiate/SKILL.md 'Preflight must select isolated Stage 1'
reject_text .agents/skills/plan-review/SKILL.md 'Finalize the current Plan Review checkpoint before sending the plan mutation.'
reject_text .agents/skills/change-update/SKILL.md 'current-item roadmap update'

delta_root=openspec/specs
require_text "$delta_root/governed-review/spec.md" '### Requirement: Eligible human-triggered review always runs without implied mutation authority'
require_text "$delta_root/governed-review/spec.md" '#### Scenario: Human explicitly requests isolated review'
require_text "$delta_root/plan-review/spec.md" '### Requirement: Governing workflows share the method without invoking the direct entry point'
require_text "$delta_root/roadmap-development/spec.md" '### Requirement: Honest roadmap continuation without an isolated reviewer'
require_text "$delta_root/change-review/spec.md" '### Requirement: Eligible owner-requested delivery review always runs'
require_text "$delta_root/change-initiation/spec.md" 'SHALL NOT independently assess or disposition roadmap'
require_text "$delta_root/change-update/spec.md" 'SHALL NOT independently'
require_text "$delta_root/plan-review/spec.md" 'identify current misalignment, uncertainty, or defects'
require_text "$delta_root/plan-review/spec.md" "assess the proposed response's complete impact, including roadmap impact"

managed=$(mktemp)
canary_review=$(mktemp)
canary_route=$(mktemp)
trap 'rm -f "$managed" "$canary_review" "$canary_route"' EXIT
sed -n '/<!-- BEGIN OPENSPEC GOVERNANCE KIT -->/,/<!-- END OPENSPEC GOVERNANCE KIT -->/p' AGENTS.md >"$managed"
cmp -s "$managed" .openspec-kit/templates/agents-block.md || {
  echo 'managed AGENTS.md block differs from template' >&2
  exit 1
}

test "$(sed '/^[[:space:]]*$/d' .openspec-kit/distribution.txt | paste -sd ' ' -)" = '.agents/skills/ .openspec-kit/' || {
  echo 'distribution boundary changed' >&2
  exit 1
}

reject_text "$review" 'Use hidden session state to select review mode.'
reject_text "$review" 'Expose an isolation budget to the user.'

sed 's/Human entry uses context-integrated Stage 1 in the presiding context/Human entry uses isolated read-only Stage 1 by default/' "$review" >"$canary_review"
if check_human_default "$canary_review"; then
  echo 'human-entry contradiction canary did not fail' >&2
  exit 1
fi

cp .agents/skills/change-update/SKILL.md "$canary_route"
printf '\nrecommend Roadmap Develop and ask the owner directly\n' >>"$canary_route"
if check_mutation_roadmap_boundary "$canary_route"; then
  echo 'mutation-workflow ownership canary did not fail' >&2
  exit 1
fi

echo 'governance contract checks passed'
