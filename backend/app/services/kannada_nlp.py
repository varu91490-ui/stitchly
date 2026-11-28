"""
Multilingual Voice & Natural Language Processing Engine for Stitchly Tailoring & Boutique Management
Supports Kannada (kn-IN), Hindi (hi-IN), and English (en-IN) natural speech for:
- Customer Names (e.g. ಲಕ್ಷ್ಮಿ, ರಮ್ಯಾ, Priya, Pooja, सुनीता, पूजा)
- Garments and Quantities (Blouse, Kurti, Salwar, Lehenga, Gown, Shirt, Trousers, Alterations)
- Order Total Pricing & Item-wise Pricing
- Advance and Partial Payments
- Delivery Dates (Tomorrow, Specific date, Day of week)
- Conversational Business Queries (Income, Balances, Deliveries)
"""

import re
from datetime import datetime, timedelta, timezone, date
from decimal import Decimal
from typing import Optional, List, Dict, Any, Tuple

# Word-to-number mapping (Kannada, Hindi, English)
KANNADA_NUMBER_WORDS = {
    # Kannada
    "ಅರ್ಧ": 0.5,
    "ಒಂದು": 1, "ಒಂದ್": 1,
    "ಎರಡು": 2, "ಎರಡ್": 2,
    "ಮೂರು": 3, "ಮೂರ್": 3,
    "ನಾಲ್ಕು": 4, "ನಾಕ್": 4,
    "ಐದು": 5, "ಐದ್": 5,
    "ಆರು": 6, "ಆರ್": 6,
    "ಏಳು": 7, "ಏಳ್": 7,
    "ಎಂಟು": 8, "ಎಂಟ್": 8,
    "ಒಂಬತ್ತು": 9, "ಒಂಭತ್ತು": 9,
    "ಹತ್ತು": 10, "ಹತ್": 10,
    "ಹನ್ನೊಂದು": 11, "ಹನ್ನೆರಡು": 12, "ಹದಿಮೂರು": 13, "ಹದಿನಾಲ್ಕು": 14,
    "ಹದಿನೈದು": 15, "ಹದಿನಾರು": 16, "ಹದಿನೇಳು": 17, "ಹದಿನೆಂಟು": 18,
    "ಹತ್ತೊಂಬತ್ತು": 19, "ಇಪ್ಪತ್ತು": 20, "ಇಪ್ಪತ್ತೈದು": 25, "ಮೂವತ್ತು": 30,
    "ಮೂವತ್ತೈದು": 35, "ನಲವತ್ತು": 40, "ನಲವತ್ತೈದು": 45, "ಐವತ್ತು": 50,
    "ಅರವತ್ತು": 60, "ಎಪ್ಪತ್ತು": 70, "ಎಂಬತ್ತು": 80, "ತೊಂಬತ್ತು": 90,
    "ನೂರು": 100, "ನೂರ್": 100, "ಇನ್ನೂರು": 200, "ಮುನ್ನೂರು": 300,
    "ನಾನೂರು": 400, "ಐನೂರು": 500, "ಆರುನೂರು": 600, "ಏಳುನೂರು": 700,
    "ಎಂಟುನೂರು": 800, "ಒಂಬೈನೂರು": 900,
    "ಸಾವಿರ": 1000, "ಸಾವ್ರ": 1000, "ಒಂದು ಸಾವಿರ": 1000,
    "ಎರಡು ಸಾವಿರ": 2000, "ಮೂರು ಸಾವಿರ": 3000, "ನಾಲ್ಕು ಸಾವಿರ": 4000, "ಐದು ಸಾವಿರ": 5000,

    # English
    "one": 1, "two": 2, "three": 3, "four": 4, "five": 5,
    "six": 6, "seven": 7, "eight": 8, "nine": 9, "ten": 10,
    "eleven": 11, "twelve": 12, "fifteen": 15, "twenty": 20, "twenty five": 25,
    "thirty": 30, "fifty": 50, "hundred": 100, "two hundred": 200,
    "three hundred": 300, "four hundred": 400, "five hundred": 500,
    "six hundred": 600, "seven hundred": 700, "eight hundred": 800, "nine hundred": 900,
    "thousand": 1000, "one thousand": 1000, "two thousand": 2000, "three thousand": 3000,

    # Hindi
    "एक": 1, "दो": 2, "तीन": 3, "चार": 4, "पांच": 5, "पाँच": 5,
    "छह": 6, "सात": 7, "आठ": 8, "नौ": 9, "दस": 10,
    "ग्यारह": 11, "बारह": 12, "पंद्रह": 15, "बीस": 20, "पच्चीस": 25,
    "तीस": 30, "पचास": 50, "सौ": 100, "दो सौ": 200, "तीन सौ": 300,
    "चार सौ": 400, "पांच सौ": 500, "छह सौ": 600, "सात सौ": 700, "आठ सौ": 800, "नौ सौ": 900,
    "हजार": 1000, "हज़ार": 1000, "एक हजार": 1000, "दो हजार": 2000, "तीन हजार": 3000
}

# Ordinal dates (1st to 31st in Kannada, English, Hindi)
KANNADA_ORDINAL_DATES = {
    "ಒಂದನೇ": 1, "ಒಂದನೆ": 1, "1st": 1, "first": 1, "पहला": 1, "1 तारीख": 1,
    "ಎರಡನೇ": 2, "ಎರಡನೆ": 2, "2nd": 2, "second": 2, "दूसरा": 2, "2 तारीख": 2,
    "ಮೂರನೇ": 3, "ಮೂರನೆ": 3, "3rd": 3, "third": 3, "तीसरा": 3, "3 तारीख": 3,
    "ನಾಲ್ಕನೇ": 4, "ನಾಲ್ಕನೆ": 4, "4th": 4, "चौथा": 4,
    "ಐದನೇ": 5, "ಐದನೆ": 5, "5th": 5, "पांचवां": 5,
    "ಆರನೇ": 6, "ಆರನೆ": 6, "6th": 6,
    "ಏಳನೇ": 7, "ಏಳನೆ": 7, "7th": 7,
    "ಎಂಟನೇ": 8, "ಎಂಟನೆ": 8, "8th": 8,
    "ಒಂಬತ್ತನೇ": 9, "ಒಂಬತ್ತನೆ": 9, "9th": 9,
    "ಹತ್ತನೇ": 10, "ಹತ್ತನೆ": 10, "10th": 10, "दसवीं": 10,
    "ಹನ್ನೊಂದನೇ": 11, "ಹನ್ನೊಂದನೆ": 11, "11th": 11,
    "ಹನ್ನೆರಡನೇ": 12, "ಹನ್ನೆರಡನೆ": 12, "12th": 12,
    "ಹದಿಮೂರನೇ": 13, "ಹದಿಮೂರನೆ": 13, "13th": 13,
    "ಹದಿನಾಲ್ಕನೇ": 14, "ಹದಿನಾಲ್ಕನೆ": 14, "14th": 14,
    "ಹದಿನೈದನೇ": 15, "ಹದಿನೈದನೆ": 15, "15ನೇ": 15, "15th": 15, "पंद्रहवीं": 15, "15 तारीख": 15,
    "ಹದಿನಾರನೇ": 16, "ಹದಿನಾರನೆ": 16, "16th": 16,
    "ಹದಿನೇಳನೇ": 17, "ಹದಿನೇಳನೆ": 17, "17th": 17,
    "ಹದಿನೆಂಟನೇ": 18, "ಹದಿನೆಂಟನೆ": 18, "18th": 18,
    "ಹತ್ತೊಂಬತ್ತನೇ": 19, "ಹತ್ತೊಂಬತ್ತನೆ": 19, "19th": 19,
    "ಇಪ್ಪತ್ತನೇ": 20, "ಇಪ್ಪತ್ತನೆ": 20, "20th": 20, "बीसवीं": 20, "20 तारीख": 20,
    "ಇಪ್ಪತ್ತೊಂದನೇ": 21, "ಇಪ್ಪತ್ತೆರಡನೇ": 22, "ಇಪ್ಪತ್ತೈದನೇ": 25, "25th": 25, "25 तारीख": 25,
    "ಮೂವತ್ತನೇ": 30, "30th": 30, "ಮೂವತ್ತೊಂದನೇ": 31, "31st": 31
}

# Garment name patterns across Kannada, English, Hindi
GARMENT_SYNONYMS = {
    "ಬ್ಲೌಸ್": ["ಬ್ಲೌಸ್", "ಬ್ಲೌಸು", "ಕುಪ್ಪಸ", "blouse", "blous", "blowse", "ब्लाउज", "ब्लाउज़"],
    "ಚೂಡಿದಾರ್": ["ಚೂಡಿದಾರ್", "ಚುಡಿದಾರ್", "ಡ್ರೆಸ್", "churidar", "dress", "chudidar", "ಸುಟ್", "ಸಲ್ವಾರ್", "salwar", "सलवार", "सूट", "चूड़ीदार"],
    "ಸೀರೆ ಫಾಲ್ಸ್": ["ಸೀರೆ ಫಾಲ್ಸ್", "ಫಾಲ್ಸ್", "ಜಿಗ್ ಜ್ಯಾಗ್", "ಜಿಗ್ ಜಾಗ್", "falls", "saree falls", "sari falls", "साड़ी फॉल्स", "पीको फॉल्स"],
    "ಲಂಗ": ["ಲಂಗ", "ಪಾಲ್ವಾಡೆ", "ಪಾಟಿ", "ಲೆಹೆಂಗಾ", "lehenga", "skirt", "langa", "लहंगा", "घाघरा"],
    "ಕುರ್ತಿ": ["ಕುರ್ತಿ", "ಕುರ್ತಾ", "ಟಾಪ್", "kurti", "kurta", "top", "कुर्ती", "कुर्ता"],
    "ಗೌನ್": ["ಗೌನ್", "ಫ್ರಾಕ್", "ಮ್ಯಾಕ್ಸಿ", "gown", "frock", "maxi", "गाउन", "मैक्सी"],
    "ಪ್ಯಾಂಟ್": ["ಪ್ಯಾಂಟ್", "ಪ್ಯಾಂಟು", "pant", "trousers", "trouser", "पैंट", "ट्राउजर"],
    "ಶರ್ಟ್": ["ಶರ್ಟ್", "ಶರ್ಟು", "ಅಂಗಿ", "shirt", "कमीज", "शर्ट"]
}

DAYS_OF_WEEK = {
    "ಸೋಮವಾರ": 0, "monday": 0, "सोमवार": 0,
    "ಮಂಗಳವಾರ": 1, "tuesday": 1, "मंगलवार": 1,
    "ಬುಧವಾರ": 2, "wednesday": 2, "बुधवार": 2,
    "ಗುರುವಾರ": 3, "thursday": 3, "गुरुवार": 3, "बृहस्पतिवार": 3,
    "ಶುಕ್ರವಾರ": 4, "friday": 4, "शुक्रवार": 4,
    "ಶನಿವಾರ": 5, "saturday": 5, "शनिवार": 5,
    "ಭಾನುವಾರ": 6, "sunday": 6, "रविवार": 6
}

def normalize_text(text: str) -> str:
    """Clean text, unify spacing and lowercasing."""
    if not text:
        return ""
    text = text.strip()
    text = re.sub(r"\s+", " ", text)
    return text

def parse_kannada_number_phrase(phrase: str) -> Optional[int]:
    """Extract integer amount from spoken Kannada, Hindi, English or digit expression."""
    phrase = phrase.strip().lower()
    
    # Check direct digits
    digit_match = re.search(r"(\d+)", phrase)
    if digit_match:
        return int(digit_match.group(1))

    # Match compound words
    words = phrase.split()
    total = 0

    # Direct phrase match
    if phrase in KANNADA_NUMBER_WORDS:
        val = KANNADA_NUMBER_WORDS[phrase]
        return int(val)

    for w in words:
        if w in KANNADA_NUMBER_WORDS:
            val = KANNADA_NUMBER_WORDS[w]
            if val == 1000:
                if total == 0:
                    total = 1000
                else:
                    total = total * 1000
            elif val >= 100:
                total += int(val)
            else:
                total += int(val)

    return total if total > 0 else None

def extract_customer_name(text: str) -> Optional[str]:
    """
    Extracts the customer name from natural Kannada, Hindi, and English phrases.
    """
    cleaned = normalize_text(text)
    
    stopwords = {
        # Kannada
        "ಒಟ್ಟು", "ಸಾವಿರ", "ಐನೂರು", "ರೂಪಾಯಿ", "ಅಡ್ವಾನ್ಸ್", "ಮುಂಗಡ", "ಕೊಟ್ಟಿದ್ದಾರೆ",
        "ಕೊಡಬೇಕು", "ತಾರೀಖಿಗೆ", "ತಾರೀಖು", "ದಿನಾಂಕ", "ಇವತ್ತು", "ನಾಳೆ", "ನಾಡಿದ್ದು", "ಹಣ", "ಬಾಕಿ", "ಆರ್ಡರ್",
        "ಹೊಸ", "ಎರಡು", "ಮೂರು", "ನಾಲ್ಕು", "ಐದು", "ಆರು", "ಏಳು", "ಎಂಟು", "ಒಂಬತ್ತು", "ಹತ್ತು", "ಒಂದು",
        "ಬ್ಲೌಸ್", "ಚೂಡಿದಾರ್", "ಬಟ್ಟೆ", "ಬಟ್ಟೆಗಳು", "ಅವರು", "ಅವರ", "ಗೆ", "ನನಗೆ", "ಖಾತೆ", "ಖರ್ಚು",
        "ಬಂದಿದೆ", "ಬಂತು", "ಎಷ್ಟು", "ಯಾವಾಗ", "ಯಾರ", "ಇನ್ನೂ", "ಇದೆ", "ದಯವಿಟ್ಟು", "ಮಾಡಬೇಕು",
        # English
        "add", "new", "customer", "order", "total", "rupees", "rs", "advance", "delivery", "tomorrow",
        "date", "blouse", "kurti", "dress", "for", "gave", "given", "please", "make", "today",
        # Hindi
        "नया", "ग्राहक", "का", "की", "के", "को", "दीजिए", "दिया", "है", "कुल", "रुपये", "एडवांस",
        "तारीख", "कल", "परसों", "ब्लाउज", "कुर्ती", "सूट", "बनाना"
    }
    for ord_w in KANNADA_ORDINAL_DATES.keys():
        stopwords.add(ord_w)
    for num_w in KANNADA_NUMBER_WORDS.keys():
        stopwords.add(str(num_w))

    # Pattern: 'customer <Name>' or 'ग्राहक <Name>' or '<Name> ಕೊಟ್ಟಿದ್ದಾರೆ'
    match_en = re.search(r"(?:customer|client|for)\s+([A-Za-z\u0C80-\u0CFF\u0900-\u097F]+)", cleaned, re.IGNORECASE)
    if match_en:
        cand = match_en.group(1).strip()
        if cand.lower() not in stopwords and len(cand) >= 2:
            return cand

    match_hi = re.search(r"(?:ग्राहक|कस्टमर)\s+([A-Za-z\u0C80-\u0CFF\u0900-\u097F]+)", cleaned)
    if match_hi:
        cand = match_hi.group(1).strip()
        if cand.lower() not in stopwords and len(cand) >= 2:
            return cand

    # Pattern: '<Name> ಅವರ...' or '<Name> ಕೊಟ್ಟಿದ್ದಾರೆ...'
    match_kn = re.search(r"^([^\s\d]+?)(?:\s+ಅವರ|\s+ಗೆ|\s+ಹತ್ರ)?\s+(?:ಎರಡು|ಮೂರು|ನಾಲ್ಕು|ಐದು|ಒಂದು|\d+|ಬ್ಲೌಸ್|ಚೂಡಿದಾರ್|ಕೊಟ್ಟಿದ್ದಾರೆ|ಬಟ್ಟೆ)", cleaned)
    if match_kn:
        candidate = match_kn.group(1).strip()
        if candidate.lower() not in stopwords and not candidate.endswith(("ನೇ", "ನೆ", "th", "st", "nd", "rd")) and len(candidate) >= 2:
            return candidate

    tokens = cleaned.split()
    if tokens:
        first = tokens[0]
        if first.endswith(("ನೇ", "ನೆ", "th", "st", "nd", "rd")):
            return None
        first_clean = re.sub(r"(ಅವರ|ಗೆ|ಹತ್ರ|ನು|ji|जी)$", "", first)
        if first_clean and first_clean.lower() not in stopwords and len(first_clean) >= 2:
            return first_clean

    return None

def extract_garments(text: str) -> List[Dict[str, Any]]:
    """Extracts garments and quantities from multilingual speech."""
    results = []
    text_lower = text.lower()

    for standard_name, synonyms in GARMENT_SYNONYMS.items():
        for syn in synonyms:
            pattern = rf"(?:(\d+|ಒಂದು|ಎರಡು|ಮೂರು|ನಾಲ್ಕು|ಐದು|one|two|three|four|five|एक|दो|तीन|चार|पाँच|पांच)\s+)?{re.escape(syn)}"
            matches = re.finditer(pattern, text_lower)
            for m in matches:
                qty_word = m.group(1)
                qty = 1
                if qty_word:
                    qty = parse_kannada_number_phrase(qty_word) or 1
                
                existing = next((item for item in results if item["garment_name"] == standard_name), None)
                if existing:
                    existing["quantity"] += qty
                else:
                    results.append({
                        "garment_name": standard_name,
                        "quantity": qty,
                        "unit_price": None,
                        "line_total": None
                    })
                break
    return results

def extract_pricing_and_payments(text: str) -> Tuple[Optional[Decimal], Optional[Decimal]]:
    """
    Extracts total amount and advance/partial payment amount across Kannada, Hindi, and English.
    """
    total_amount: Optional[Decimal] = None
    advance_amount: Optional[Decimal] = None
    text_clean = text.lower()

    # Advance patterns
    advance_match = re.search(
        r"(?:(\d+|ಒಂದು|ಎರಡು|ಮೂರು|ನಾಲ್ಕು|ಐದು|ನೂರು|ಇನ್ನೂರು|ಮುನ್ನೂರು|ನಾನೂರು|ಐನೂರು|ಆರುನೂರು|ಏಳುನೂರು|ಎಂಟುನೂರು|ಒಂಬೈನೂರು|ಸಾವಿರ|\d+\s*ಸಾವಿರ|one|two|three|five|hundred|thousand|एक|दो|तीन|सौ|हजार|हज़ार)\s*(?:ರೂಪಾಯಿ|ರೂ|rs|inr|rupees|रुपये|रुपए)?\s*(?:ಅಡ್ವಾನ್ಸ್|ಮುಂಗಡ|advance|ಕೊಟ್ಟಿದ್ದಾರೆ|ಪಾವತಿ|एडवांस))"
        r"|(?:(?:ಅಡ್ವಾನ್ಸ್|ಮುಂಗಡ|advance|एडवांस)\s*(?:ಆಗಿ|is|of)?\s*(\d+|ಒಂದು|ಎರಡು|ಮೂರು|ನಾಲ್ಕು|ಐದು|ನೂರು|ಇನ್ನೂರು|ಮುನ್ನೂರು|ನಾನೂರು|ಐನೂರು|ಆರುನೂರು|ಏಳುನೂರು|ಎಂಟುನೂರು|ಒಂಬೈನೂರು|ಸಾವಿರ|one|two|three|five|hundred|thousand|एक|दो|तीन|सौ|हजार)\s*(?:ರೂಪಾಯಿ|ರೂ|rs|rupees|रुपये)?)",
        text_clean
    )
    if advance_match:
        amt_str = advance_match.group(1) or advance_match.group(2)
        if amt_str:
            num = parse_kannada_number_phrase(amt_str)
            if num:
                advance_amount = Decimal(str(num))

    # Total order amount patterns
    total_match = re.search(
        r"(?:(?:ಒಟ್ಟು|ಟೋಟಲ್|total|ಮೊತ್ತ|ರೇಟ್|price|cost|कुल)\s*(?:ಆಗಿ|is|of)?\s*(\d+|ಒಂದು|ಎರಡು|ಮೂರು|ನಾಲ್ಕು|ಐದು|ನೂರು|ಇನ್ನೂರು|ಮುನ್ನೂರು|ನಾನೂರು|ಐನೂರು|ಆರುನೂರು|ಏಳುನೂರು|ಎಂಟುನೂರು|ಒಂಬೈನೂರು|ಸಾವಿರ|one|two|three|hundred|thousand|एक|दो|तीन|सौ|हजार)\s*(?:ರೂಪಾಯಿ|ರೂ|rs|rupees|रुपये)?)",
        text_clean
    )
    if total_match:
        amt_str = total_match.group(1)
        if amt_str:
            num = parse_kannada_number_phrase(amt_str)
            if num:
                total_amount = Decimal(str(num))
    else:
        # Check if entire sentence is just an amount like "ಸಾವಿರ ರೂಪಾಯಿ", "1000 rupees", "पाँच सौ रुपये"
        generic_match = re.search(
            r"(\d+|ನೂರು|ಇನ್ನೂರು|ಮುನ್ನೂರು|ನಾನೂರು|ಐನೂರು|ಆರುನೂರು|ಏಳುನೂರು|ಎಂಟುನೂರು|ಒಂಬೈನೂರು|ಸಾವಿರ|hundred|thousand|सौ|हजार)\s*(?:ರೂಪಾಯಿ|ರೂ|rs|rupees|रुपये|रुपए)",
            text_clean
        )
        if generic_match and not advance_amount:
            num = parse_kannada_number_phrase(generic_match.group(1))
            if num:
                total_amount = Decimal(str(num))

    return total_amount, advance_amount

def extract_delivery_date(text: str) -> Optional[datetime]:
    """Extracts expected delivery date across Kannada, Hindi, and English."""
    text_clean = text.lower()
    now = datetime.now(timezone.utc)

    # Tomorrow / ನಾಳೆ / कल
    if any(k in text_clean for k in ["ನಾಳೆ", "tomorrow", "कल"]):
        return now + timedelta(days=1)
    
    # Day after tomorrow / ನಾಡಿದ್ದು / परसों
    if any(k in text_clean for k in ["ನಾಡಿದ್ದು", "day after tomorrow", "परसों", "परसो"]):
        return now + timedelta(days=2)

    # Days of week
    for day_name, day_num in DAYS_OF_WEEK.items():
        if day_name in text_clean:
            current_day = now.weekday()
            days_ahead = (day_num - current_day) % 7
            if days_ahead == 0:
                days_ahead = 7
            return now + timedelta(days=days_ahead)

    # Ordinal date matching
    for ord_word, day_val in KANNADA_ORDINAL_DATES.items():
        if ord_word in text_clean or f"{day_val}ನೇ" in text_clean or f"{day_val}ನೆ" in text_clean or f"{day_val} तारीख" in text_clean:
            target_year = now.year
            target_month = now.month
            if day_val < now.day:
                target_month += 1
                if target_month > 12:
                    target_month = 1
                    target_year += 1
            try:
                return datetime(target_year, target_month, day_val, 18, 0, 0, tzinfo=timezone.utc)
            except ValueError:
                pass

    match = re.search(r"(\d+)\s*(?:ನೇ|ನೆ|th|st|nd|rd|तारीख)?\s*(?:ತಾರೀಖು|ತಾರೀಖಿಗೆ|ದಿನಾಂಕ|date|delivery|तारीख)", text_clean)
    if match:
        day_val = int(match.group(1))
        if 1 <= day_val <= 31:
            target_year = now.year
            target_month = now.month
            if day_val < now.day:
                target_month += 1
                if target_month > 12:
                    target_month = 1
                    target_year += 1
            try:
                return datetime(target_year, target_month, day_val, 18, 0, 0, tzinfo=timezone.utc)
            except ValueError:
                pass

    return None

def classify_voice_query(query: str) -> Dict[str, Any]:
    """Classifies voice questions in Kannada, English, or Hindi."""
    q = normalize_text(query).lower()

    # 1. Today's income
    if any(k in q for k in ["ಇವತ್ತು ಎಷ್ಟು ಹಣ", "ಇಂದಿನ ಹಣ", "ಇವತ್ತಿನ ಕಲೆಕ್ಷನ್", "today income", "today collection", "how much income today", "आज कितना पैसा", "आज की कमाई", "आज का कलेक्शन"]):
        return {"intent": "TODAY_INCOME", "customer_name": None}

    # 2. Monthly income
    if any(k in q for k in ["ಈ ತಿಂಗಳು ಎಷ್ಟು", "ತಿಂಗಳ ಆದಾಯ", "monthly income", "this month collection", "इस महीने का कलेक्शन", "इस महीने की कमाई"]):
        return {"intent": "MONTHLY_INCOME", "customer_name": None}

    # 3. Tomorrow's deliveries
    if any(k in q for k in ["ನಾಳೆ ಯಾರ ಬಟ್ಟೆ", "ನಾಳೆ ಕೊಡಬೇಕಾದ", "tomorrow delivery", "deliveries tomorrow", "कल किसकी डिलीवरी", "कल क्या देना है"]):
        return {"intent": "TOMORROW_DELIVERIES", "customer_name": None}

    # 4. Pending orders
    if any(k in q for k in ["ಯಾವ ಆರ್ಡರ್ಗಳು ಇನ್ನೂ ಬಾಕಿ", "ಬಾಕಿ ಆರ್ಡರ್ಗಳು", "pending orders", "unfinished orders", "कितने आर्डर बाकी हैं", "पेंडिंग ऑर्डर्स"]):
        return {"intent": "PENDING_ORDERS", "customer_name": None}

    # 5. Customer timeline / history
    if any(k in q for k in ["ಯಾವಾಗ ಬಟ್ಟೆ ಕೊಟ್ಟಿದ್ದರು", "order history", "history", "ऑर्डर हिस्ट्री", "कब दिया था"]):
        cust = extract_customer_name(q)
        return {"intent": "CUSTOMER_TIMELINE", "customer_name": cust}

    # 6. Customer balance
    if any(k in q for k in ["ಎಷ್ಟು ಹಣ ಕೊಡಬೇಕು", "ಎಷ್ಟು ಬಾಕಿ ಇದೆ", "balance", "how much balance", "कितना बाकी है", "कितने पैसे देने हैं"]):
        cust = extract_customer_name(q)
        return {"intent": "CUSTOMER_BALANCE", "customer_name": cust}

    return {"intent": "UNKNOWN", "customer_name": None}
