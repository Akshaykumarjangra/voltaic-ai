#!/usr/bin/env python3
"""
Voltaic-AI: LCA Engine & Data Processor
Transforms raw battery data into an eco-aware, sanitized JSON database.
"""

import json
import re
from typing import List, Dict, Optional, Any

def extract_numeric(text: str, pattern: str) -> Optional[float]:
    """Extract numeric value using regex pattern."""
    if not text:
        return None
    match = re.search(pattern, str(text), re.IGNORECASE)
    if match:
        try:
            return float(match.group(1))
        except (ValueError, IndexError):
            return None
    return None

def calculate_green_score(material_name: str, title: str, abstract: str = "") -> tuple[int, str]:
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
    full_text = f"{material_name} {title} {abstract}".lower()
    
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

def process_battery_data(input_file: str, output_file: str):
    """
    Main processing function: Ingest -> Sanitize -> LCA Score -> Output JSON.
    """
    print(f"[LCA ENGINE] Starting...")
    print(f"[INPUT] Reading: {input_file}")
    
    with open(input_file, 'r', encoding='utf-8') as f:
        lines = f.readlines()
    
    # Parse header
    headers = lines[0].strip().split('\t')
    print(f"[OK] Found {len(headers)} columns")
    
    materials = []
    skipped = 0
    
    for idx, line in enumerate(lines[1:], start=1):
        if not line.strip():
            continue
            
        fields = line.strip().split('\t')
        
        try:
            # Map fields to columns
            row_data = {headers[i]: (fields[i] if i < len(fields) else "") for i in range(len(headers))}
            
            # Extract core fields
            material_name = row_data.get('Material_Name', 'Unknown Material')
            title = row_data.get('title', '')
            abstract = row_data.get('Abstract', '')
            
            # THE IMMUNE SYSTEM: Extract Capacity & Voltage
            capacity = extract_numeric(
                row_data.get('Capacity', '') or abstract,
                r'(\d+\.?\d*)\s*mAh'
            )
            voltage = extract_numeric(
                row_data.get('Voltage', '') or abstract,
                r'(\d+\.?\d*)\s*[Vv]'
            )
            cycle_life = extract_numeric(
                row_data.get('Cycle_Life', '') or abstract,
                r'(\d+)\s*cycle'
            )
            
            # THE LCA ENGINE: Calculate Green Score
            green_score, eco_label = calculate_green_score(material_name, title, abstract)
            
            # Split authors/emails into arrays
            authors_raw = row_data.get('Authors', '')
            emails_raw = row_data.get('Emails', '')
            
            authors = [a.strip() for a in authors_raw.split(';') if a.strip()] if authors_raw else []
            emails = [e.strip() for e in emails_raw.split(';') if e.strip()] if emails_raw else []
            
            # Build clean record
            material = {
                'Material_Name': material_name,
                'Capacity_mAh_g': capacity,
                'Voltage': voltage,
                'Cycle_Life': cycle_life,
                'title': title,
                'Abstract': abstract,
                'Authors': authors,
                'Emails': emails,
                'source_index': idx,
                
                # LCA Fields
                'green_score': green_score,
                'eco_label': eco_label,
                
                # Additional metadata
                'journal': row_data.get('Journal', 'N/A'),
                'publication_date': row_data.get('Year', ''),
                'doi': row_data.get('DOI', ''),
            }
            
            materials.append(material)
            
        except Exception as e:
            print(f"[WARNING] Skipped row {idx}: {str(e)}")
            skipped += 1
            continue
    
    print(f"\n[SUCCESS] Processing Complete!")
    print(f"[STATS] Total Materials: {len(materials)}")
    print(f"[STATS] Skipped: {skipped}")
    
    # Calculate eco distribution
    eco_counts = {
        'Eco-Friendly': sum(1 for m in materials if m['eco_label'] == 'Eco-Friendly'),
        'Neutral': sum(1 for m in materials if m['eco_label'] == 'Neutral'),
        'Hazard Risk': sum(1 for m in materials if m['eco_label'] == 'Hazard Risk'),
    }
    
    print(f"\n[ECO DISTRIBUTION]")
    for label, count in eco_counts.items():
        pct = (count / len(materials) * 100) if materials else 0
        print(f"  {label}: {count} ({pct:.1f}%)")
    
    # Write output
    print(f"\n[OUTPUT] Writing to: {output_file}")
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump(materials, f, indent=2, ensure_ascii=False)
    
    print("[DONE] LCA Engine Complete!")

if __name__ == '__main__':
    process_battery_data(
        input_file='batteries-v10-i06_20260118.txt',
        output_file='database.json'
    )
