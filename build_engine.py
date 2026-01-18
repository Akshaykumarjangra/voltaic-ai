import csv
import re
import os
import shutil
import json
from datetime import datetime

# ==========================================
# CONFIGURATION (The Singularity Settings)
# ==========================================
INPUT_FILE = os.path.join('raw_data', 'batteries-v10-i06_20260118.txt')
DIST_DIR = 'dist'
# RAZORPAY_KEY_ID removed - Using Direct Link Strategy
BASE_URL = "https://voltaic-ai.com"

# ==========================================
# THE IMMUNE SYSTEM (Data Extraction & Healing)
# ==========================================
def extract_physics(text):
    """
    Scans abstract text for 'Capacity' and 'Voltage'.
    Self-Healing: Returns 'See Abstract' if regex fails.
    """
    if not text:
        return {'capacity': 'See Abstract', 'voltage': 'See Abstract'}
    
    # Extract Capacity (mAh/g) - Handles unicode minus
    cap_match = re.search(r'(\d+(?:\.\d+)?)\s*mAh\s*g[-−]1', text, re.IGNORECASE)
    capacity = cap_match.group(1) if cap_match else 'See Abstract'
    
    # Extract Voltage (V) - Look for "3.4 V" etc
    vol_match = re.search(r'(\d+(?:\.\d+)?)\s*V\b', text)
    voltage = vol_match.group(1) if vol_match else 'See Abstract'
    
    return {'capacity': capacity, 'voltage': voltage}

def load_data():
    """
    Ingests the raw tab-delimited text file.
    """
    print(f"[*] Ingesting Source: {INPUT_FILE}")
    data = []
    
    # Check if file exists
    if not os.path.exists(INPUT_FILE):
        print(f"[!] Critical Error: Input file not found at {INPUT_FILE}")
        return []

    with open(INPUT_FILE, 'r', encoding='utf-8', errors='replace') as f:
        # Use DictReader with tab delimiter
        reader = csv.DictReader(f, delimiter='\t')
        
        for i, row in enumerate(reader):
            # The Immune System: Extract Physics
            stats = extract_physics(row.get('ABSTRACT', ''))
            
            item = {
                'id': i,
                'title': row.get('TITLE', 'Untitled Research'),
                'abstract': row.get('ABSTRACT', 'No abstract available.'),
                'author': row.get('AUTHOR', 'Unknown Author'),
                'doi': row.get('DOI', ''),
                'capacity': stats['capacity'],
                'voltage': stats['voltage'],
                'keywords': row.get('KEYWORDS', '')
            }
            data.append(item)
            
    print(f"[*] Ingestion Complete. {len(data)} records loaded.")
    return data

# ==========================================
# THE VISUAL SYSTEM (Tailwind + "Void" Theme)
# ==========================================
def get_head_common(title="Voltaic-AI"):
    return f"""
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <!-- Tailwind CSS (CDN) -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700&family=JetBrains+Mono:wght@400;700&display=swap" rel="stylesheet">
    <script>
        tailwind.config = {{
          theme: {{
            extend: {{
              fontFamily: {{
                sans: ['Inter', 'sans-serif'],
                mono: ['JetBrains Mono', 'monospace'],
              }},
              colors: {{
                void: '#020617',
              }}
            }}
          }}
        }}
    </script>
    <style>
        body {{ background-color: #020617; }}
        /* Hypnotic Pulse */
        @keyframes pulse-glow {{
            0%, 100% {{ box-shadow: 0 0 10px rgba(45, 212, 191, 0.1); }}
            50% {{ box-shadow: 0 0 25px rgba(45, 212, 191, 0.3); }}
        }}
        .pulse-btn {{ animation: pulse-glow 3s infinite; }}
    </style>
    """

def get_razorpay_script():
    """
    Injects the Revenue System (Direct Link Mode).
    """
    return f"""
    <!-- Razorpay Revenue System (Direct Link) -->
    <script>
        function unlockDatabase() {{
            // Singularity Revenue Redirect
            window.open("https://razorpay.me/@akshaykumar6678", "_blank");
        }}
    </script>
    """

def generate_index(data):
    """
    Generates the Dashboard (index.html) with Search Trap.
    """
    card_html = ""
    for item in data:
        card_html += f"""
        <a href="material_{item['id']}.html" class="search-item group block p-6 bg-slate-900/50 backdrop-blur-md border border-slate-800 rounded-xl hover:border-teal-500/50 transition-all duration-300" data-text="{item['title'].lower()} {item['abstract'].lower()}">
            <div class="flex justify-between items-start mb-4">
                <span class="px-3 py-1 text-xs font-mono text-teal-400 bg-teal-400/10 rounded-full border border-teal-400/20">
                    {item['capacity']} mAh/g
                </span>
                <span class="text-xs font-mono text-slate-500">{item['voltage']}V</span>
            </div>
            <h3 class="text-lg font-bold text-slate-200 group-hover:text-teal-400 transition-colors mb-2 line-clamp-2">
                {item['title']}
            </h3>
            <p class="text-sm text-slate-400 line-clamp-2 font-light">
                {item['abstract']}
            </p>
        </a>
        """

    html = f"""<!DOCTYPE html>
<html lang="en">
<head>
    {get_head_common("Voltaic-AI | The Singularity Database")}
</head>
<body class="bg-slate-950 text-slate-200 font-sans antialiased min-h-screen relative overflow-x-hidden">
    
    <!-- Background Grid -->
    <div class="fixed inset-0 z-0 opacity-20 pointer-events-none" 
         style="background-image: radial-gradient(#1e293b 1px, transparent 1px); background-size: 32px 32px;"></div>

    <div class="relative z-10 container mx-auto px-6 py-12">
        <header class="text-center mb-16">
            <h1 class="text-6xl font-black tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-r from-slate-200 to-slate-500">
                Voltaic<span class="text-teal-400">AI</span>
            </h1>
            <p class="text-slate-500 text-xl font-light">The World's Largest Battery Physics Model.</p>
        </header>

        <!-- Search Trap -->
        <div class="max-w-2xl mx-auto mb-12 relative">
            <input type="text" id="searchInput" 
                class="w-full bg-slate-900/80 border border-slate-800 text-slate-200 px-6 py-4 rounded-full text-lg focus:outline-none focus:border-teal-500/50 focus:ring-1 focus:ring-teal-500/50 transition-all font-mono placeholder-slate-600"
                placeholder="Search materials (e.g. 'LFP', 'High Voltage') ...">
            <div class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-600 text-sm font-mono border border-slate-800 px-2 py-1 rounded">/</div>
        </div>

        <!-- Material Grid -->
        <div id="grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {card_html}
        </div>
    </div>

    <!-- Monetization: Floating Action Button -->
    <button onclick="unlockDatabase()" class="pulse-btn fixed bottom-8 right-8 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-4 px-8 rounded-full shadow-2xl z-50 transition-all transform hover:scale-105 flex items-center gap-2">
        <span>⚡ Unlock Full Database</span>
        <span class="bg-slate-950/20 px-2 py-0.5 rounded text-sm">₹999</span>
    </button>

    {get_razorpay_script()}

    <!-- Client-Side Search Logic -->
    <script>
        const searchInput = document.getElementById('searchInput');
        const items = document.querySelectorAll('.search-item');

        // Instant Filter
        searchInput.addEventListener('input', (e) => {{
            const term = e.target.value.toLowerCase();
            items.forEach(item => {{
                const text = item.dataset.text;
                item.style.display = text.includes(term) ? 'block' : 'none';
            }});
        }});

        // Hotkey Trap
        document.addEventListener('keydown', (e) => {{
            if (e.key === '/' && document.activeElement !== searchInput) {{
                e.preventDefault();
                searchInput.focus();
            }}
        }});
    </script>
</body>
</html>
    """
    
    with open(os.path.join(DIST_DIR, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(html)

def generate_details(data):
    """
    Generates Detail Pages (material_{id}.html) with Schema.org AEO Trap.
    """
    for item in data:
        # Schema.org JSON-LD
        schema = {
            "@context": "https://schema.org",
            "@type": "Dataset",
            "name": f"{item['title']} - Battery Data",
            "description": f"Analysis of {item['title']}. Capacity: {item['capacity']}, Voltage: {item['voltage']}",
            "creator": {"@type": "Organization", "name": "Voltaic-AI"},
            "variableMeasured": [
                {"@type": "PropertyValue", "name": "Specific Capacity", "value": f"{item['capacity']} mAh/g"},
                {"@type": "PropertyValue", "name": "Voltage", "value": f"{item['voltage']} V"}
            ]
        }

        html = f"""<!DOCTYPE html>
<html lang="en">
<head>
    {get_head_common(f"{item['title'][:50]}... | Voltaic-AI")}
    <script type="application/ld+json">
    {json.dumps(schema)}
    </script>
</head>
<body class="bg-slate-950 text-slate-200 font-sans antialiased min-h-screen flex flex-col items-center justify-center p-6 relative">
    
    <div class="fixed inset-0 z-0 opacity-20 pointer-events-none" 
         style="background-image: radial-gradient(#1e293b 1px, transparent 1px); background-size: 32px 32px;"></div>

    <div class="relative z-10 max-w-4xl w-full">
        <a href="index.html" class="inline-block mb-8 text-teal-400 font-mono hover:text-teal-300 transition-colors">← BACK TO DATABASE</a>
        
        <div class="bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <!-- Top Line Decoration -->
            <div class="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-teal-500 to-transparent opacity-50"></div>
            
            <span class="inline-block px-3 py-1 mb-6 text-xs font-mono text-teal-400 bg-teal-400/10 rounded-full border border-teal-400/20">
                MATERIAL ANALYSIS
            </span>

            <h1 class="text-3xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-slate-400 mb-8 leading-tight">
                {item['title']}
            </h1>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div class="p-6 bg-slate-950/50 rounded-xl border border-slate-800 text-center">
                    <span class="block text-slate-500 text-sm font-mono mb-2 uppercase tracking-widest">Capacity</span>
                    <span class="text-4xl font-mono font-bold text-teal-400">{item['capacity']}</span>
                    <span class="text-sm text-slate-500 ml-2">mAh/g</span>
                </div>
                <div class="p-6 bg-slate-900/30 rounded-xl border border-slate-800 text-center">
                    <span class="block text-slate-500 text-sm font-mono mb-2 uppercase tracking-widest">Voltage</span>
                    <span class="text-4xl font-mono font-bold text-purple-400">{item['voltage']}</span>
                    <span class="text-sm text-slate-500 ml-2">V</span>
                </div>
            </div>

            <div class="prose prose-invert prose-slate max-w-none">
                <h3 class="text-teal-400 font-mono text-lg mb-4">ABSTRACT</h3>
                <p class="text-lg leading-relaxed text-slate-300">{item['abstract']}</p>
                <div class="mt-8 pt-8 border-t border-slate-800">
                    <p class="text-sm text-slate-500 font-mono">DOI: {item['doi']} | Author: {item['author']}</p>
                </div>
            </div>
        </div>
    </div>

    <!-- Monetization -->
    <button onclick="unlockDatabase()" class="pulse-btn fixed bottom-8 right-8 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold py-4 px-8 rounded-full shadow-2xl z-50 transition-all transform hover:scale-105 flex items-center gap-2">
        <span>⚡ Unlock Full</span>
    </button>
    
    {get_razorpay_script()}

</body>
</html>
        """
        
        with open(os.path.join(DIST_DIR, f"material_{item['id']}.html"), 'w', encoding='utf-8') as f:
            f.write(html)

def generate_sitemap(data):
    """
    Generates sitemap.xml for SEO.
    """
    sitemap = """<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url>
        <loc>""" + BASE_URL + """/</loc>
        <changefreq>daily</changefreq>
        <priority>1.0</priority>
    </url>
"""
    for item in data:
        sitemap += f"""    <url>
        <loc>{BASE_URL}/material_{item['id']}.html</loc>
        <changefreq>weekly</changefreq>
        <priority>0.8</priority>
    </url>
"""
    sitemap += "</urlset>"
    
    with open(os.path.join(DIST_DIR, 'sitemap.xml'), 'w', encoding='utf-8') as f:
        f.write(sitemap)

# ==========================================
# ORCHESTRATION
# ==========================================
def main():
    print(">>> INITIALIZING SINGULARITY BUILD ENGINE v2...")
    
    # Clean Build
    if os.path.exists(DIST_DIR):
        shutil.rmtree(DIST_DIR)
    os.makedirs(DIST_DIR)

    # Ingest & Heal
    data = load_data()
    
    if not data:
        print("[!] Aborting build: No data found.")
        return

    # Build Site
    print(f"[*] Constructing {len(data)} Hypnotic Interfaces...")
    generate_index(data)
    generate_details(data)
    generate_sitemap(data)
    
    print(">>> BUILD COMPLETE. The System is Online.")
    print(f">>> Output located in: {os.path.abspath(DIST_DIR)}")

if __name__ == "__main__":
    main()
