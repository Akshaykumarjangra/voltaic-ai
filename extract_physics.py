import pandas as pd
import json
import os
import google.generativeai as genai
from tqdm import tqdm
import time
import argparse
import sys

# Configure logging (simple print for now, can be upgraded to logging module)
def log_info(msg):
    print(f"[INFO] {msg}")

def log_error(msg):
    print(f"[ERROR] {msg}", file=sys.stderr)

def get_api_key():
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        log_error("GEMINI_API_KEY environment variable not set.")
        log_error("Please set it temporarily: $env:GEMINI_API_KEY='your_key'")
        return None
    return api_key

def extract_parameters(abstract, model_name='models/gemini-2.0-flash'):
    """
    Calls Gemini to extract battery parameters from the abstract.
    """
    if not abstract or pd.isna(abstract):
        return None
        
    prompt = f"""
    Extract the following information from the battery research abstract below.
    Return ONLY a JSON object with these keys:
    - Material_Name (string)
    - Capacity_mAh_g (numeric or null)
    - Voltage (numeric or null)
    - Cycle_Life (numeric or null)

    Abstract:
    {abstract}
    """
    
    try:
        model = genai.GenerativeModel(model_name)
        response = model.generate_content(
            prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        return json.loads(response.text)
    except Exception as e:
        log_error(f"Extraction error with {model_name}: {e}")
        return None

def main():
    parser = argparse.ArgumentParser(description="Extract battery parameters from abstracts using Gemini.")
    parser.add_argument("--dry-run", action="store_true", help="Check configuration and exit without processing.")
    parser.add_argument("--limit", type=int, default=0, help="Limit number of papers to process (0 for partial/all).")
    parser.add_argument("--rate-limit", type=float, default=4.0, help="Seconds to wait between requests.")
    args = parser.parse_args()

    # check API key
    api_key = get_api_key()
    if not api_key:
        sys.exit(1)

    genai.configure(api_key=api_key)

    if args.dry_run:
        log_info("Configuration check passed. API Key found.")
        try:
            # Simple list models check to verify connectivity
            list(genai.list_models())
            log_info("Gemini API connectivity verified.")
        except Exception as e:
            log_error(f"Failed to connect to Gemini API: {e}")
            sys.exit(1)
        sys.exit(0)

    input_file = 'clean_battery_data.csv'
    output_file = 'database.json'
    
    if not os.path.exists(input_file):
        log_error(f"{input_file} not found.")
        sys.exit(1)

    # Read the data
    try:
        df = pd.read_csv(input_file)
        log_info(f"Loaded {len(df)} papers for analysis.")
    except Exception as e:
        log_error(f"Failed to read input file: {e}")
        sys.exit(1)

    # Load existing results if any (to resume)
    results = []
    if os.path.exists(output_file):
        try:
            with open(output_file, 'r', encoding='utf-8') as f:
                results = json.load(f)
            log_info(f"Resuming from {len(results)} existing records.")
        except Exception as e:
            log_error(f"Failed to load existing results (starting fresh): {e}")
            results = []

    processed_indices = {r.get('source_index') for r in results if 'source_index' in r}

    # Model fallback strategy
    models_to_try = [
        'models/gemini-2.0-flash', 
        'models/gemini-flash-latest', 
        'models/gemini-pro-latest'
    ]

    count = 0
    # Iterate through rows
    for index, row in tqdm(df.iterrows(), total=len(df), desc="Processing"):
        # Check explicit limit
        if args.limit > 0 and count >= args.limit:
            log_info(f"Reached processing limit of {args.limit}.")
            break

        if index in processed_indices:
            continue
            
        abstract = row.get('ABSTRACT')
        if not abstract:
            continue

        data = None
        for model_name in models_to_try:
            data = extract_parameters(abstract, model_name)
            if data:
                break # Success
            # If failed, loop continues to next model
            time.sleep(1) # tiny backoff between model switches

        if data:
            data['source_index'] = index
            data['title'] = row.get('TITLE', 'No Title')
            results.append(data)
            count += 1
            
            # INCREMENTAL SAVE: Save after every success to prevent data loss
            try:
                with open(output_file, 'w', encoding='utf-8') as f:
                    json.dump(results, f, indent=4)
            except Exception as e:
                log_error(f"Failed to save results: {e}")
        
        # Rate limiting
        time.sleep(args.rate_limit) 

    log_info(f"Completed. Final results in {output_file}.")

if __name__ == "__main__":
    main()

