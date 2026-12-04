#!/usr/bin/env bash
# SPDX-FileCopyrightText: 2026 Azhar Momin
# SPDX-License-Identifier: MIT

set -euo pipefail

base="https://api.cloudflare.com/client/v4/accounts/${CF_ACCOUNT_ID}/pages/projects/azharmomin-dev-preview/deployments"
page=1

while :; do
  resp=$(curl -fsS -H "Authorization: Bearer ${CF_API_TOKEN}" "${base}?page=${page}&per_page=25")
  ids=$(echo "$resp" | jq -r --arg branch "$PR_BRANCH" '.result[] | select(.deployment_trigger.metadata.branch == $branch) | .id')

  if [ -n "$ids" ]; then
    for id in $ids; do
      curl -fsS -X DELETE -H "Authorization: Bearer ${CF_API_TOKEN}" "${base}/${id}?force=true" >/dev/null
      echo "Deleted preview deployment $id ($PR_BRANCH)"
    done
  fi

  total_pages=$(echo "$resp" | jq -r '.result_info.total_pages // 1')
  [ "$page" -ge "$total_pages" ] && break
  page=$((page + 1))
done
