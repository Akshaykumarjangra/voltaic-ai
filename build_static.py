import json
import os
import shutil
from pathlib import Path

# Configuration
DIST_DIR = 'dist'
STATIC_DIR = 'static'
DB_FILE = 'database.json'

def clean_build():
    if os.path.exists(DIST_DIR):
        shutil.rmtree(DIST_DIR)
    os.makedirs(DIST_DIR)
    os.makedirs(os.path.join(DIST_DIR, 'material'))
    
    # Copy assets
    if os.path.exists(STATIC_DIR):
        shutil.copytree(STATIC_DIR, os.path.join(DIST_DIR, 'static'))

import re

def clean_number(value):
    """
    Self-Healing: Extracts pure numbers from dirty strings.
    "120 mAh" -> 120.0
    "3.4 V" -> 3.4
    """
    if value is None:
        return None
    if isinstance(value, (int, float)):
        return value
    
    # Strip non-numeric except dots
    clean = re.sub(r'[^0-9.]', '', str(value))
    try:
        return float(clean) if clean else None
    except ValueError:
        return None

def validate_item(item, index):
    """
    The Immune System: Sanitizes a single record.
    """
    clean_item = item.copy()
    
    # Heal: Material Name
    if not clean_item.get('Material_Name'):
        clean_item['Material_Name'] = "Unknown Material"
        
    # Heal: Numbers
    clean_item['Capacity_mAh_g'] = clean_number(clean_item.get('Capacity_mAh_g'))
    clean_item['Voltage'] = clean_number(clean_item.get('Voltage'))
    clean_item['Cycle_Life'] = clean_number(clean_item.get('Cycle_Life'))
    
    # Ensure ID
    if 'id' not in clean_item:
        clean_item['id'] = f"{clean_item.get('source_index', index)}"
        
    return clean_item

def load_data():
    if not os.path.exists(DB_FILE):
        print("Database not found!")
        return []
    with open(DB_FILE, 'r', encoding='utf-8') as f:
        raw_data = json.load(f)
    
    print(f"Immune System: Scanning {len(raw_data)} records...")
    validated_data = [validate_item(item, idx) for idx, item in enumerate(raw_data)]
    return validated_data


def generate_sitemap(data):
    """
    Generates sitemap.xml for Google Indexing.
    """
    base_url = "https://voltaic-ai.com" # Replace with actual domain
    
    xml = """<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>""" + base_url + """/</loc>
        <changefreq>daily</changefreq>
        <priority>1.0</priority>
    </url>
"""
    for item in data:
        safe_id = item.get('id')
        xml += f"""    <url>
        <loc>{base_url}/material/{safe_id}.html</loc>
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
    </url>
"""
    xml += "</urlset>"
    
    with open(os.path.join(DIST_DIR, 'sitemap.xml'), 'w', encoding='utf-8') as f:
        f.write(xml)

def generate_robots():
    """
    Generates robots.txt
    """
    content = """User-agent: *
Allow: /
Sitemap: https://voltaic-ai.com/sitemap.xml
"""
    with open(os.path.join(DIST_DIR, 'robots.txt'), 'w', encoding='utf-8') as f:
        f.write(content)

def generate_index(data):
    cards_html = ""
    for idx, item in enumerate(data):
        safe_id = item.get('id', f"mat-{idx}")
        
        cards_html += f"""
        <a href="material/{safe_id}.html" class="glass-card material-card" data-name="{item.get('Material_Name', '')}" data-title="{item.get('title', '')}">
            <div style="margin-bottom: 1rem;">
                <span class="stat-tag">{item.get('Capacity_mAh_g') or 'N/A'} mAh/g</span>
                <span class="voltage">{item.get('Voltage') or '?'}V</span>
            </div>
            <h2>{item.get('Material_Name', 'Unknown')}</h2>
            <p class="desc">{item.get('title', '')}</p>
        </a>
        """

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Voltaic-AI | 10,000 Cr Battery Database</title>
    <meta name="description" content="The self-healing battery intelligence platform.">
    <!-- Social Cards (Open Graph) -->
    <meta property="og:title" content="Voltaic-AI | 10,000 Cr Battery Database" />
    <meta property="og:description" content="The self-healing battery intelligence platform." />
    <meta property="og:type" content="website" />
    <meta property="og:image" content="https://voltaic-ai.com/og-image.jpg" />
    
    <link rel="stylesheet" href="static/style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
</head>
<body>
    <div class="container">
        <header style="padding-top: 4rem; margin-bottom: 2rem;">
            <h1>Voltaic<span class="highlight">AI</span></h1>
            <p class="subtitle">The <span class="highlight">Self-Healing</span> Database of Battery Physics.</p>
        </header>

        <div class="search-wrapper">
            <input type="text" id="search" class="search-input" placeholder="Search materials (e.g. 'LFP', 'Lithium') [/] ">
        </div>

        <div class="grid" id="grid">
            {cards_html}
        </div>
    </div>
    <script src="static/script.js"></script>
</body>
</html>
    """
    
    with open(os.path.join(DIST_DIR, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(html)

def generate_details(data):
    for idx, item in enumerate(data):
        safe_id = item.get('id', f"mat-{idx}")
        mat_name = item.get('Material_Name')
        capacity = item.get('Capacity_mAh_g')
        voltage = item.get('Voltage')
        
        # Schema.org JSON-LD (Dual Intent: Dataset + FAQ)
        schema_dataset = {
            "@context": "https://schema.org",
            "@type": "Dataset",
            "name": f"{mat_name} Battery Data",
            "description": f"Capacity: {capacity} mAh/g, Voltage: {voltage} V",
            "variableMeasured": [
                {"@type": "PropertyValue", "name": "Specific Capacity", "value": capacity, "unitText": "mAh/g"},
                {"@type": "PropertyValue", "name": "Voltage", "value": voltage, "unitText": "V"}
            ]
        }
        
        schema_faq = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [{
                "@type": "Question",
                "name": f"What is the specific capacity of {mat_name}?",
                "acceptedAnswer": {
                    "@type": "Answer",
                    "text": f"The specific capacity of {mat_name} is {capacity} mAh/g, based on recent analysis."
                }
            }]
        }
        
        html = f"""<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{mat_name} Analysis - Voltaic AI</title>
    <meta name="description" content="Detailed atomic breakdown of {mat_name}. Specific Capacity: {capacity} mAh/g. Voltage: {voltage} V.">
    
    <!-- Open Graph for Viral Sharing -->
    <meta property="og:title" content="{mat_name} | Voltaic Analysis" />
    <meta property="og:description" content="Capacity: {capacity} mAh/g | Voltage: {voltage} V" />
    <meta property="og:type" content="article" />
    
    <link rel="stylesheet" href="../static/style.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;800&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
    <script type="application/ld+json">
    [{json.dumps(schema_dataset)}, {json.dumps(schema_faq)}]
    </script>
</head>
<body>
    <div class="container">
        <a href="../index.html" class="back-link">← BACK TO SEARCH</a>
        
        <div class="detail-header">
            <div class="stat-tag" style="font-size: 1rem; margin-bottom: 1.5rem;">ATOMIC ANALYSIS</div>
            <h1>{mat_name}</h1>
        </div>

        <div class="glass-card detail-stats">
            <div class="stat-box">
                <span class="stat-value breathe">{capacity or 'N/A'}</span>
                <span class="stat-label">Capacity (mAh/g)</span>
            </div>
            <div class="stat-box">
                <span class="stat-value" style="color: var(--text-purple);">{voltage or 'N/A'}</span>
                <span class="stat-label">Voltage (V)</span>
            </div>
            <div class="stat-box">
                <span class="stat-value" style="color: #60a5fa;">{item.get('Cycle_Life') or 'N/A'}</span>
                <span class="stat-label">Cycle Life</span>
            </div>
        </div>
        
        <!-- GEO: Visible AI Summary (Replaces Hidden Trap) -->
        <div class="glass-card ai-summary">
            <h3 class="highlight">AI Quick Brief</h3>
            <p><strong>{mat_name}</strong> demonstrates a specific capacity of <strong>{capacity} mAh/g</strong> 
            with an average operating voltage of <strong>{voltage} V</strong>.</p>
        </div>

        <div class="glass-card full-text">
            <h3>Research Context</h3>
            <p>{item.get('title')}</p>
        </div>
    </div>
</body>
</html>
        """
        
        with open(os.path.join(DIST_DIR, 'material', f'{safe_id}.html'), 'w', encoding='utf-8') as f:
            f.write(html)

def main():
    print("Starting Singularity Build...")
    clean_build()
    data = load_data()
    print(f"Loaded {len(data)} materials.")
    
    # Pre-process IDs
    for i, d in enumerate(data):
        if 'id' not in d:
             d['id'] = f"{d.get('source_index', i)}"

    generate_index(data)
    generate_details(data)
    generate_sitemap(data)
    generate_robots()
    print("Build Complete. /dist is ready with SEO enhancements.")

if __name__ == "__main__":
    main()
