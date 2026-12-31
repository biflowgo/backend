#!/usr/bin/env bash
# Prints the version of a release/X.Y.Z or hotfix/X.Y.Z branch.
# Fails if the name is not valid or does not match package.json.
set -euo pipefail

branch="${1:-}"
number='(0|[1-9][0-9]*)'

if [[ ! "$branch" =~ ^(release|hotfix)/($number\.$number\.$number)$ ]]; then
  echo "::error::La rama '$branch' debe llamarse release/X.Y.Z o hotfix/X.Y.Z" >&2
  exit 1
fi

version="${BASH_REMATCH[2]}"
package_version="$(node -p "require('./package.json').version")"

if [[ "$version" != "$package_version" ]]; then
  echo "::error::La rama indica $version, pero package.json tiene $package_version" >&2
  exit 1
fi

echo "$version"
