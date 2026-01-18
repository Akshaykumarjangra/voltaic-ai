import { validateBatteryData } from '@/lib/validator';
import { MetadataRoute } from 'next';
import fs from 'fs';
import path from 'path';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const dbPath = path.join(process.cwd(), 'database.json');
    let materials: any[] = [];

    if (fs.existsSync(dbPath)) {
        const rawData = fs.readFileSync(dbPath, 'utf-8');
        materials = validateBatteryData(JSON.parse(rawData));
    }

    const materialUrls = materials.map((material) => ({
        url: `${baseUrl}/material/${material.id}`,
        lastModified: new Date(),
        changeFrequency: 'weekly' as const,
        priority: 0.8,
    }));

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'daily',
            priority: 1,
        },
        ...materialUrls,
    ];
}
