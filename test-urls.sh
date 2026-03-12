#!/bin/bash
URLS=(
    "https://images.unsplash.com/photo-1558961363-fa8fdf82db35"
    "https://images.unsplash.com/photo-1512152272829-40af8af87266"
    "https://images.unsplash.com/photo-1513104890138-7c749659a591"
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1"
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836"
    "https://images.unsplash.com/photo-1493770348161-369560ae357d"
    "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327"
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38"
    "https://images.unsplash.com/photo-1484723091786-44473e6a9f0f"
)

for URL in "${URLS[@]}"; do
    STATUS=$(curl -s -I "$URL" | head -n 1 | awk '{print $2}')
    if [ "$STATUS" != "200" ]; then
        echo "BROKEN: $URL (Status $STATUS)"
    fi
done
echo "DONE"
