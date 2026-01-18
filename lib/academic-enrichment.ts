/**
 * Academic Enrichment Service
 * Fetches metadata from CrossRef and OpenAlex APIs to enrich battery material data
 * with DOI information, citations, and author details.
 */

export interface DOIMetadata {
    doi: string;
    title: string;
    authors: Array<{
        name: string;
        affiliation?: string;
        orcid?: string;
    }>;
    journal: string;
    publicationDate: string;
    abstract?: string;
    license?: string;
}

export interface CitationData {
    count: number;
    lastChecked: string;
}

/**
 * Fetch metadata from CrossRef API using DOI
 * @param doi - Digital Object Identifier (e.g., "10.1038/s41560-020-00772-6")
 * @returns DOI metadata or null if not found
 */
export async function fetchDOIMetadata(doi: string): Promise<DOIMetadata | null> {
    try {
        const cleanDOI = doi.trim().replace(/^https?:\/\/(dx\.)?doi\.org\//, '');
        const response = await fetch(`https://api.crossref.org/works/${encodeURIComponent(cleanDOI)}`, {
            headers: {
                'User-Agent': 'Voltaic-AI/1.0 (mailto:research@voltaic-ai.com)',
            },
        });

        if (!response.ok) {
            console.warn(`CrossRef API error for DOI ${doi}:`, response.statusText);
            return null;
        }

        const data = await response.json();
        const work = data.message;

        // Extract authors
        const authors = (work.author || []).map((author: any) => ({
            name: `${author.given || ''} ${author.family || ''}`.trim(),
            affiliation: author.affiliation?.[0]?.name,
            orcid: author.ORCID?.replace('http://orcid.org/', ''),
        }));

        // Extract publication date
        const datePublished = work['published-print']?.['date-parts']?.[0] ||
            work['published-online']?.['date-parts']?.[0] ||
            work['created']?.['date-parts']?.[0];

        const publicationDate = datePublished
            ? `${datePublished[0]}-${String(datePublished[1] || 1).padStart(2, '0')}-${String(datePublished[2] || 1).padStart(2, '0')}`
            : 'Unknown';

        return {
            doi: work.DOI,
            title: work.title?.[0] || 'Untitled',
            authors,
            journal: work['container-title']?.[0] || 'Unknown Journal',
            publicationDate,
            abstract: work.abstract,
            license: work.license?.[0]?.URL,
        };
    } catch (error) {
        console.error('Error fetching DOI metadata:', error);
        return null;
    }
}

/**
 * Get citation count from OpenAlex API
 * @param doi - Digital Object Identifier
 * @returns Citation count and timestamp
 */
export async function getCitationCount(doi: string): Promise<CitationData | null> {
    try {
        const cleanDOI = doi.trim().replace(/^https?:\/\/(dx\.)?doi\.org\//, '');
        const response = await fetch(`https://api.openalex.org/works/doi:${encodeURIComponent(cleanDOI)}`, {
            headers: {
                'User-Agent': 'Voltaic-AI/1.0 (mailto:research@voltaic-ai.com)',
            },
        });

        if (!response.ok) {
            console.warn(`OpenAlex API error for DOI ${doi}:`, response.statusText);
            return null;
        }

        const data = await response.json();

        return {
            count: data.cited_by_count || 0,
            lastChecked: new Date().toISOString(),
        };
    } catch (error) {
        console.error('Error fetching citation count:', error);
        return null;
    }
}

/**
 * Validate ORCID ID format
 * @param orcid - ORCID identifier (e.g., "0000-0002-1825-0097")
 * @returns true if valid format
 */
export function validateORCID(orcid: string): boolean {
    const orcidRegex = /^\d{4}-\d{4}-\d{4}-\d{3}[0-9X]$/;
    return orcidRegex.test(orcid);
}

/**
 * Enrich material data with academic metadata from DOI
 * @param materialData - Partial material data with at least a DOI
 * @returns Enriched material data
 */
export async function enrichMaterialWithDOI(materialData: { doi: string;[key: string]: any }) {
    const { doi } = materialData;

    if (!doi) {
        throw new Error('DOI is required for enrichment');
    }

    // Fetch metadata in parallel
    const [doiMetadata, citationData] = await Promise.all([
        fetchDOIMetadata(doi),
        getCitationCount(doi),
    ]);

    if (!doiMetadata) {
        throw new Error(`Failed to fetch metadata for DOI: ${doi}`);
    }

    return {
        ...materialData,
        doi: doiMetadata.doi,
        title: doiMetadata.title,
        authors: doiMetadata.authors,
        journal: doiMetadata.journal,
        publication_date: doiMetadata.publicationDate,
        abstract: doiMetadata.abstract,
        license: doiMetadata.license,
        citation_count: citationData?.count || 0,
        peer_reviewed: true, // Assume peer-reviewed if in CrossRef
        last_updated: new Date().toISOString(),
    };
}

/**
 * Batch enrich multiple materials with DOI metadata
 * @param materials - Array of materials with DOIs
 * @param batchSize - Number of concurrent requests (default: 5)
 * @returns Array of enriched materials
 */
export async function batchEnrichMaterials(
    materials: Array<{ doi: string;[key: string]: any }>,
    batchSize: number = 5
) {
    const results = [];

    for (let i = 0; i < materials.length; i += batchSize) {
        const batch = materials.slice(i, i + batchSize);
        const enrichedBatch = await Promise.allSettled(
            batch.map(material => enrichMaterialWithDOI(material))
        );

        enrichedBatch.forEach((result, index) => {
            if (result.status === 'fulfilled') {
                results.push(result.value);
            } else {
                console.error(`Failed to enrich material ${i + index}:`, result.reason);
                results.push(batch[index]); // Keep original data
            }
        });

        // Rate limiting: wait 200ms between batches
        if (i + batchSize < materials.length) {
            await new Promise(resolve => setTimeout(resolve, 200));
        }
    }

    return results;
}

/**
 * Generate BibTeX citation from material data
 * @param material - Material with academic metadata
 * @returns BibTeX formatted citation
 */
export function generateBibTeX(material: {
    id: string;
    Material_Name: string;
    doi?: string;
    title?: string;
    authors?: Array<{ name: string }>;
    journal?: string;
    publication_date?: string;
}): string {
    const year = material.publication_date?.split('-')[0] || 'n.d.';
    const authorsStr = material.authors?.map(a => a.name).join(' and ') || 'Unknown';
    const title = material.title || material.Material_Name;
    const journal = material.journal || 'Unknown Journal';

    return `@article{${material.id},
  author = {${authorsStr}},
  title = {${title}},
  journal = {${journal}},
  year = {${year}},
  doi = {${material.doi || 'N/A'}}
}`;
}
