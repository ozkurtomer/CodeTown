#!/usr/bin/env bash
# Scans a few popular open-source .NET repositories and writes their cities
# to web/public/cities/ for the live demo.
set -euo pipefail

out="web/public/cities"
work="$(mktemp -d)"
mkdir -p "$out"

dotnet build src/CodeTown.Cli/CodeTown.Cli.csproj -c Release -o "$work/cli" -v quiet

# id|label|repo|folder to scan
cities=(
  "newtonsoft-json|Newtonsoft.Json|JamesNK/Newtonsoft.Json|Src/Newtonsoft.Json"
  "serilog|Serilog|serilog/serilog|src/Serilog"
  "polly|Polly|App-vNext/Polly|src/Polly.Core"
  "mediatr|MediatR|jbogard/MediatR|src/MediatR"
  "dapper|Dapper|DapperLib/Dapper|Dapper"
  "codetown|CodeTown (this repo)|ozkurtomer/CodeTown|src"
)

index="["
for entry in "${cities[@]}"; do
  IFS='|' read -r id label repo folder <<< "$entry"
  if [ "$id" = "codetown" ]; then
    src="$PWD/$folder"
  else
    git clone --depth 1 --quiet "https://github.com/$repo" "$work/$id"
    src="$work/$id/$folder"
    [ -d "$src" ] || src="$work/$id"
  fi
  dotnet "$work/cli/CodeTown.Cli.dll" "$src" "$out/$id.json" > /dev/null
  echo "$label: $(grep -c '"name"' "$out/$id.json") buildings"
  index+="{\"id\":\"$id\",\"label\":\"$label\",\"repo\":\"https://github.com/$repo\"},"
done
echo "${index%,}]" > "$out/index.json"
