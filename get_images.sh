#!/bin/bash
URLS=(
    "https://images.unsplash.com/photo-1558961363-fa8fdf82db35" # Sweets
    "https://images.unsplash.com/photo-1568901346375-23c9450c58cd" # Burger
    "https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b" # Cakes
    "https://images.unsplash.com/photo-1496116218417-1a781b1c416c" # Dumplings/Appetizers
    "https://images.unsplash.com/photo-1585032226651-759b368d7246" # Noodles
    "https://images.unsplash.com/photo-1572490122747-3968b75bb699" # Cold Coffee
    "https://images.unsplash.com/photo-1601050690597-df0568f70950" # Samosa
    "https://images.unsplash.com/photo-1513104890138-7c749659a591" # Pizza (known good)
    "https://images.unsplash.com/photo-1563514971844-31fc5df308a0" # Indian food / Curry
)

for URL in "${URLS[@]}"; do
    STATUS=$(curl -s -I "$URL" | head -n 1 | awk '{print $2}')
    if [ "$STATUS" == "200" ]; then
        echo "VALID: $URL"
    else
        echo "BROKEN: $URL (Status $STATUS)"
    fi
done
