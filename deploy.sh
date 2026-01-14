#!/bin/bash

# ============================================
# Deploy AI-Akademin till Synology Web Station
# ============================================

# KONFIGURERA DESSA VARIABLER:
SYNOLOGY_USER="mattiaswahlberg"          # Ditt Synology-användarnamn
SYNOLOGY_HOST="neomeda-nas.local"        # Din Synology IP eller hostname
SYNOLOGY_PATH="/volume2/web/ai-akademin" # Sökväg på NAS:en

# Färger för output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${YELLOW}========================================${NC}"
echo -e "${YELLOW}  AI-Akademin Deploy till Synology${NC}"
echo -e "${YELLOW}========================================${NC}"
echo ""

# Kontrollera att vi är i rätt mapp
if [ ! -f "index.html" ]; then
    echo -e "${RED}Fel: Kör detta skript från ai-learning-app mappen${NC}"
    exit 1
fi

# Visa konfiguration
echo -e "Mål: ${GREEN}${SYNOLOGY_USER}@${SYNOLOGY_HOST}:${SYNOLOGY_PATH}${NC}"
echo ""

# Fråga om bekräftelse
read -p "Vill du fortsätta? (j/n) " -n 1 -r
echo ""

if [[ ! $REPLY =~ ^[Jj]$ ]]; then
    echo "Avbrutet."
    exit 0
fi

echo ""
echo -e "${YELLOW}Skapar fjärrmapp...${NC}"

# Skapa mappen på Synology om den inte finns
ssh "${SYNOLOGY_USER}@${SYNOLOGY_HOST}" "mkdir -p ${SYNOLOGY_PATH}"

echo -e "${YELLOW}Kopierar filer...${NC}"

# Kopiera filer med rsync (exkluderar onödiga filer)
rsync -avz --progress \
    --exclude='.git' \
    --exclude='.gitignore' \
    --exclude='node_modules' \
    --exclude='.DS_Store' \
    --exclude='deploy.sh' \
    --exclude='*.md' \
    --exclude='.claude' \
    ./ "${SYNOLOGY_USER}@${SYNOLOGY_HOST}:${SYNOLOGY_PATH}/"

if [ $? -eq 0 ]; then
    echo ""
    echo -e "${GREEN}========================================${NC}"
    echo -e "${GREEN}  Deploy klar!${NC}"
    echo -e "${GREEN}========================================${NC}"
    echo ""
    echo -e "Din sida finns nu på: ${GREEN}http://${SYNOLOGY_HOST}/ai-akademin/${NC}"
    echo ""
    echo "Tips: Konfigurera Virtual Host i Web Station för en"
    echo "      snyggare URL (t.ex. ai.dindomän.se)"
else
    echo ""
    echo -e "${RED}Något gick fel vid kopiering.${NC}"
    echo "Kontrollera att:"
    echo "  - SSH är aktiverat på din Synology"
    echo "  - Användarnamn och lösenord är korrekt"
    echo "  - Sökvägen finns eller kan skapas"
    exit 1
fi
