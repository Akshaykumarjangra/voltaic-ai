import { z } from 'zod';

// Helper to strip non-numeric characters and parse float
const strictNumber = z.union([
    z.number(),
    z.string(),
    z.null(),
    z.undefined()
]).transform((val) => {
    if (typeof val === 'number') return val;
    if (!val) return null;
    const cleaned = String(val).replace(/[^0-9.]/g, '');
    return cleaned ? parseFloat(cleaned) : null;
});

// Helper for strings that might be missing
const safeString = z.union([
    z.string(),
    z.null(),
    z.undefined()
]).transform(val => val || "N/A");

// Author schema for academic publications
const AuthorSchema = z.object({
    name: z.string(),
    affiliation: z.string().optional(),
    orcid: z.string().optional(),
});

// Voltage window schema
const VoltageWindowSchema = z.object({
    min: strictNumber,
    max: strictNumber,
});

export const BatteryMaterialSchema = z.object({
    // ==================== CORE IDENTIFIERS ====================
    Material_Name: z.string().default("Unknown Material"),
    uuid: z.string().optional(), // Unique persistent identifier for FAIR compliance

    // ==================== PHYSICS PARAMETERS ====================
    // The Hypnotic Data
    Capacity_mAh_g: strictNumber, // Handles "120 mAh" -> 120
    Voltage: strictNumber,        // Handles "3.4 V" -> 3.4
    Cycle_Life: strictNumber,     // Handles "1000 cycles" -> 1000

    // ==================== LCA & SUSTAINABILITY ====================
    green_score: z.number().min(0).max(100).optional(), // Eco-scoring (0-100)
    eco_label: z.enum(['Eco-Friendly', 'Neutral', 'Hazard Risk']).optional(),

    // ==================== ACADEMIC METADATA ====================
    // Publication Information
    doi: z.string().optional(),
    publication_date: z.string().optional(),
    journal: safeString,
    authors: z.union([
        z.array(AuthorSchema),
        z.array(z.string()) // Support legacy string arrays from Python script
    ]).optional(),
    Authors: z.array(z.string()).optional(), // Legacy field from Python script
    Emails: z.array(z.string()).optional(), // Legacy field
    Abstract: z.string().optional(), // Full abstract text
    citation_count: z.number().default(0),
    peer_reviewed: z.boolean().default(false),
    license: z.string().optional(), // CC-BY, MIT, etc.
    abstract: z.string().optional(),

    // ==================== EXPERIMENTAL CONDITIONS ====================
    // Test Environment
    test_temperature: strictNumber, // °C
    test_temperature_range: z.object({
        min: strictNumber,
        max: strictNumber,
    }).optional(),
    current_density_mA_cm2: strictNumber,
    c_rate: z.string().optional(), // "0.1C", "1C", "5C"
    voltage_window: VoltageWindowSchema.optional(),

    // Cell Configuration
    electrolyte: safeString,
    cell_type: z.enum(['coin', 'pouch', 'cylindrical', 'prismatic', 'unknown']).default('unknown'),
    electrode_loading: strictNumber, // mg/cm²

    // Measurement Protocol
    test_protocol: z.string().optional(),
    equipment: z.string().optional(),
    measurement_technique: z.string().optional(), // CV, GCD, EIS, etc.

    // ==================== MATERIAL PROVENANCE ====================
    synthesis_method: safeString,
    precursor_materials: z.string().optional(),
    purity: z.string().optional(), // "99.9%", "battery grade"
    morphology: z.string().optional(), // "nanoparticles", "bulk", "thin-film"
    particle_size: z.string().optional(), // "100 nm", "5 μm"
    surface_area: strictNumber, // m²/g
    supplier: z.string().optional(),
    batch_number: z.string().optional(),

    // ==================== PERFORMANCE CONTEXT ====================
    operating_temp_range: z.object({
        min: strictNumber,
        max: strictNumber,
    }).optional(),
    degradation_mechanism: z.string().optional(),
    coulombic_efficiency: strictNumber, // %
    energy_density: strictNumber, // Wh/kg
    power_density: strictNumber, // W/kg

    // ==================== FAIR COMPLIANCE ====================
    ontology_class: z.string().optional(), // BattINFO ontology class
    keywords: z.array(z.string()).default([]),
    data_quality_score: z.number().min(0).max(100).optional(),
    last_updated: z.string().optional(),
    data_source: safeString,

    // ==================== LEGACY FIELDS ====================
    // Metadata for the System
    source_index: z.number().optional(),
    title: safeString,

    // Computed/Derived fields
    id: z.string().optional(),
});

export type BatteryMaterial = z.infer<typeof BatteryMaterialSchema>;

/**
 * THE IMMUNE SYSTEM
 * Validates data row-by-row. If a row is fatal, it returns null (silently discarded).
 * If it's salvageable, it auto-heals using the Zod transforms above.
 */
export function validateBatteryData(data: any[]): BatteryMaterial[] {
    const validRows: BatteryMaterial[] = [];

    data.forEach((row, docIndex) => {
        const result = BatteryMaterialSchema.safeParse(row);

        if (result.success) {
            // successful auto-healing
            validRows.push({
                ...result.data,
                id: `mat-${docIndex}-${result.data.source_index ?? 0}`, // Generate stable ID
                uuid: result.data.uuid || `uuid-${Date.now()}-${docIndex}`, // Generate UUID if missing
            });
        } else {
            // Log warning but DO NOT CRASH
            console.warn(`[Immune System] Rejected toxic row at index ${docIndex}:`, result.error.flatten());
        }
    });

    return validRows;
}

/**
 * Helper function to calculate data quality score based on field completeness
 */
export function calculateDataQualityScore(material: Partial<BatteryMaterial>): number {
    const criticalFields = [
        'Material_Name', 'Capacity_mAh_g', 'Voltage', 'doi',
        'authors', 'test_temperature', 'electrolyte', 'synthesis_method'
    ];

    const optionalFields = [
        'citation_count', 'c_rate', 'cell_type', 'morphology',
        'coulombic_efficiency', 'energy_density'
    ];

    let score = 0;
    const criticalWeight = 60;
    const optionalWeight = 40;

    // Check critical fields (60% weight)
    const criticalPresent = criticalFields.filter(field =>
        material[field as keyof BatteryMaterial] &&
        material[field as keyof BatteryMaterial] !== 'N/A'
    ).length;
    score += (criticalPresent / criticalFields.length) * criticalWeight;

    // Check optional fields (40% weight)
    const optionalPresent = optionalFields.filter(field =>
        material[field as keyof BatteryMaterial] &&
        material[field as keyof BatteryMaterial] !== 'N/A'
    ).length;
    score += (optionalPresent / optionalFields.length) * optionalWeight;

    return Math.round(score);
}
