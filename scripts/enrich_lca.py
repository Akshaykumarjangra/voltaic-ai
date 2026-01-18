#!/usr/bin/env python3
"""
Voltaic-AI: LCA Engine - Enrich existing database.json with green scores
"""

import json

def calculate_green_score(material_name: str, title: str) -> tuple[int, str]:
    """
    Calculate sustainability green_score (0-100) based on LCA factors.
    
    Algorithm:
    - Start: 50 points
    - Bonuses: +10 Recycling, +10 Sodium/Na, +10 Second-life, +10 Aqueous
    - Penalties: -15 Cobalt, -10 Lead, -20 Thermal Runaway/Fire
    - Cap: Max 100, Min 0
    
    Returns: (score, eco_label)
    """
    score = 50  # Baseline
    
    # Combine all text for analysis
    full_text = f"{material_name} {title}".lower()
    
    # BONUSES (Eco-Friendly Factors)
    if any(keyword in full_text for keyword in ['recycl', 'reuse', 'circular']):
        score += 10
        
    if any(keyword in full_text for keyword in ['sodium', ' na ', 'na-ion', 'na ion']):
        score += 10
        
    if any(keyword in full_text for keyword in ['second-life', 'second life', 'repurpos']):
        score += 10
        
    if any(keyword in full_text for keyword in ['aqueous', 'water-based', 'water based']):
        score += 10
    
    # PENALTIES (Hazardous Materials/Risks)
    if any(keyword in full_text for keyword in ['cobalt', ' co ', 'co-based']):
        score -= 15
        
    if any(keyword in full_text for keyword in ['lead', ' pb ', 'lead-acid']):
        score -= 10
        
    if any(keyword in full_text for keyword in ['thermal runaway', 'fire', 'explosion', 'hazard']):
        score -= 20
    
    # Cap score
    score = max(0, min(100, score))
    
    # Assign eco_label
    if score > 75:
        eco_label = "Eco-Friendly"
    elif score >= 40:
        eco_label = "Neutral"
    else:
        eco_label = "Hazard Risk"
    
    return score, eco_label

def enrich_database():
    print("[LCA ENGINE] Starting enrichment...")
    print("[INPUT] Reading: database.json")
    
    # Load existing database
    with open('database.json', 'r', encoding='utf-8') as f:
        materials = json.load(f)
    
    print(f"[OK] Found {len(materials)} materials")
    
    # Enrich each material with green score
    enriched = 0
    for material in materials:
        material_name = material.get('Material_Name', '')
        title = material.get('title', '')
        
        # Calculate green score
        green_score, eco_label = calculate_green_score(material_name, title)
        
        material['green_score'] = green_score
        material['eco_label'] = eco_label
        enriched += 1
    
    # Calculate eco distribution
    eco_counts = {
        'Eco-Friendly': sum(1 for m in materials if m['eco_label'] == 'Eco-Friendly'),
        'Neutral': sum(1 for m in materials if m['eco_label'] == 'Neutral'),
        'Hazard Risk': sum(1 for m in materials if m['eco_label'] == 'Hazard Risk'),
    }
    
    avg_score = sum(m['green_score'] for m in materials) / len(materials)
    
    print(f"\n[SUCCESS] Enrichment Complete!")
    print(f"[STATS] Enriched: {enriched} materials")
    print(f"[STATS] Average Green Score: {avg_score:.1f}")
    
    print(f"\n[ECO DISTRIBUTION]")
    for label, count in eco_counts.items():
        pct = (count / len(materials) * 100)
        print(f"  {label}: {count} ({pct:.1f}%)")
    
    # Write output
    print(f"\n[OUTPUT] Writing to: database.json")
    with open('database.json', 'w', encoding='utf-8') as f:
        json.dump(materials, f, indent=2, ensure_ascii=False)
    
    print("[DONE] LCA Engine Complete!")

if __name__ == '__main__':
    enrich_database()
