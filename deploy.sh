
#!/usr/bin/env bash

set -euo pipefail

cd "$(dirname "$0")"

PROJECT="nomadic-rig-405009"
ZONE="us-central1-c"
INSTANCE="mz-compute-engine"
REMOTE_USER="manos"
REMOTE_DIR="/home/manos/apps/micv"
ARCHIVE="micv-build.tar.gz"

# BUILD
echo ">>> BUILDING MICV"

pnpm build

# PACKAGE
echo ">>> PACKAGING MICV"

tar -czf "$ARCHIVE" -C dist \
    index.html \
    sw.js \
    assets/ \
    font/

echo ">>> ARCHIVE CONTENTS"

tar -tzf "$ARCHIVE"

echo ">>> ARCHIVE SIZE"

du -h "$ARCHIVE"

# UPLOAD
echo ">>> UPLOADING MICV"

gcloud compute scp "$ARCHIVE" \
    "${REMOTE_USER}@${INSTANCE}:${REMOTE_DIR}/" \
    --zone "$ZONE" \
    --project "$PROJECT"

# REMOTE DEPLOYMENT
echo ">>> DEPLOYING MICV"

gcloud compute ssh "${REMOTE_USER}@${INSTANCE}" \
    --zone "$ZONE" \
    --project "$PROJECT" \
    --command "
        cd $REMOTE_DIR &&
        tar -xzf $ARCHIVE -C dist &&
        rm $ARCHIVE
    "

# LOCAL CLEANUP
rm "$ARCHIVE"

echo ">>> DEPLOYMENT COMPLETED"
