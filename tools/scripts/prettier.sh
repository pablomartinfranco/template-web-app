#!/bin/bash

# This script finds all files that are not correctly formatted by Prettier
# and displays a diff of the proposed changes for each one.

for file in $(npx prettier --check . 2>&1 | grep "\[warn\]" | awk '{print $2}' | grep -v "Code"); do
  echo "\n\n--- Diff for $file ---"
  npx prettier "$file" | diff "$file" -
done
