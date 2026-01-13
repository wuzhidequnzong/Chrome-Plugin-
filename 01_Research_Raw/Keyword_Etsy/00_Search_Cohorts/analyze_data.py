
import csv
import re
from collections import defaultdict

# Path to the file
file_path = "/Users/cui/Documents/Analysis/Chrome Plugin /01_Research_Raw/Keyword_Etsy/00_Search_Cohorts/All keywords.md"

def parse_line(line):
    # Strip whitespace
    line = line.strip()
    if not line:
        return None
        
    # Split by tab
    parts = [p.strip() for p in line.split('\t') if p.strip()]
    
    # Debug print for first few lines
    # print(f"DEBUG: {parts}")
    
    # We need at least Name and User Count
    # Expected: [Name, User Count, Publisher, Rating, Count]
    if len(parts) < 2:
        return None
        
    # Find user count. It's usually the first number-like string that is large or has commas?
    # Actually, based on file: Name, User count, Publisher...
    # [0] = Name ("EverBee ...")
    # [1] = User count ("300,000")
    
    name = parts[0]
    user_count_str = parts[1].replace(',', '')
    
    try:
        user_count = int(user_count_str)
    except ValueError:
        # Maybe the order is different or parsing failed
        return None
        
    rating = 0.0
    if len(parts) >= 4:
        try:
            rating = float(parts[3]) 
        except ValueError:
             # Try other positions? 
             pass
    
    return {
        "name": name,
        "user_count": user_count,
        "rating": rating
    }

def categorize(name):
    name_lower = name.lower()
    
    if any(x in name_lower for x in ['seo', 'rank', 'keyword', 'tag', 'analytics', 'statistic', 'analyz', 'profit', 'calculator', 'research', 'hunt']):
        return "SEO & Analytics"
    elif any(x in name_lower for x in ['download', 'saver', 'export', 'scraper', 'extract']):
        return "Data/Asset Management (Download/Export)"
    elif any(x in name_lower for x in ['review', 'karen']):
        return "Reviews & Reputation"
    elif any(x in name_lower for x in ['dropship', 'sourc', 'aliexpress', 'amazon', 'ebay', 'supply']):
        return "Dropshipping & Sourcing"
    elif any(x in name_lower for x in ['ai ', 'chatgpt', 'gpt', 'bot', 'genie', 'writer']):
        return "AI & Automation"
    elif any(x in name_lower for x in ['order', 'ship', 'label', 'sync']):
        return "Operations (Orders/Shipping)"
    elif any(x in name_lower for x in ['design', 'image', 'photo', 'edit']):
        # Overlaps with download, but if it's about editing/design
        return "Design & Listings"
    else:
        return "Other"

data = []
with open(file_path, 'r') as f:
    lines = f.readlines()
    # Skip header lines (estimated first 6 lines based on previous view)
    for line in lines[6:]: 
        parsed = parse_line(line)
        if parsed:
            data.append(parsed)

# Aggregation
categories = defaultdict(lambda: {"count": 0, "users": 0, "ratings_sum": 0, "rated_count": 0})

for item in data:
    cat = categorize(item['name'])
    categories[cat]["count"] += 1
    categories[cat]["users"] += int(item['user_count'])
    if item['rating'] > 0:
        categories[cat]["ratings_sum"] += item['rating']
        categories[cat]["rated_count"] += 1

print(f"{'Category':<40} | {'Ext Count':<10} | {'Total Users':<15} | {'Avg Rating':<10}")
print("-" * 85)

sorted_cats = sorted(categories.items(), key=lambda x: x[1]['users'], reverse=True)

for cat, stats in sorted_cats:
    avg_rating = stats['ratings_sum'] / stats['rated_count'] if stats['rated_count'] > 0 else 0
    print(f"{cat:<40} | {stats['count']:<10} | {stats['users']:<15,} | {avg_rating:.2f}")

print("\n\nTop 10 Extensions by Users:")
sorted_data = sorted(data, key=lambda x: x['user_count'], reverse=True)
for item in sorted_data[:10]:
    print(f"{item['name']} ({item['user_count']}) - {categorize(item['name'])}")

