import { NextRequest, NextResponse } from 'next/server'
import { validateBatteryData } from '@/lib/validator'
import { generateBibTeX } from '@/lib/academic-enrichment'
import fs from 'fs'
import path from 'path'

export async function GET(request: NextRequest) {
    const searchParams = request.nextUrl.searchParams
    const materialId = searchParams.get('id')

    if (!materialId) {
        return NextResponse.json({ error: 'Material ID required' }, { status: 400 })
    }

    try {
        // Load database
        const dbPath = path.join(process.cwd(), 'database.json')
        const rawData = fs.readFileSync(dbPath, 'utf-8')
        const json = JSON.parse(rawData)
        const materials = validateBatteryData(json)

        // Find material
        const material = materials.find(m => m.id === materialId)

        if (!material) {
            return NextResponse.json({ error: 'Material not found' }, { status: 404 })
        }

        // Generate BibTeX
        const bibtex = generateBibTeX(material)

        // Return as downloadable file
        return new NextResponse(bibtex, {
            status: 200,
            headers: {
                'Content-Type': 'application/x-bibtex',
                'Content-Disposition': `attachment; filename="${material.id}.bib"`,
            },
        })
    } catch (error) {
        console.error('Error generating BibTeX:', error)
        return NextResponse.json({ error: 'Failed to generate citation' }, { status: 500 })
    }
}
