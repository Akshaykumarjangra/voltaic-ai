import { ImageResponse } from 'next/og';
import { validateBatteryData } from '@/lib/validator';
import fs from 'fs';
import path from 'path';

export const runtime = 'nodejs';

export default async function Image({ params }: { params: { slug: string } }) {
    // 1. Fetch Data
    const dbPath = path.join(process.cwd(), 'database.json');
    const rawData = fs.readFileSync(dbPath, 'utf-8');
    const json = JSON.parse(rawData);
    const material = validateBatteryData(json).find(m => m.id === params.slug);

    if (!material) {
        return new ImageResponse(
            (
                <div style={{ background: '#020617', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                    Voltaic-AI // Not Found
                </div>
            )
        );
    }

    // 2. Generate Image
    return new ImageResponse(
        (
            <div
                style={{
                    height: '100%',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#020617',
                    backgroundImage: 'radial-gradient(circle at 50% 0%, #115e59 0%, #020617 50%)',
                    color: 'white',
                    fontFamily: 'sans-serif',
                    padding: '40px',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px', color: '#2dd4bf', fontSize: 20, letterSpacing: '4px', textTransform: 'uppercase' }}>
                    Voltaic-AI Report
                </div>
                <div style={{ fontSize: 70, fontWeight: 900, textAlign: 'center', lineHeight: 1.1, marginBottom: '40px', background: 'linear-gradient(to bottom, #f1f5f9, #94a3b8)', backgroundClip: 'text', color: 'transparent' }}>
                    {material.Material_Name}
                </div>

                <div style={{ display: 'flex', gap: '40px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'rgba(15, 23, 42, 0.5)', padding: '20px 40px', borderRadius: '20px', border: '1px solid #1e293b' }}>
                        <span style={{ color: '#64748b', fontSize: 18, marginBottom: 5 }}>CAPACITY</span>
                        <span style={{ color: '#2dd4bf', fontSize: 48, fontWeight: 'bold' }}>{material.Capacity_mAh_g || 'N/A'}</span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'rgba(15, 23, 42, 0.5)', padding: '20px 40px', borderRadius: '20px', border: '1px solid #1e293b' }}>
                        <span style={{ color: '#64748b', fontSize: 18, marginBottom: 5 }}>VOLTAGE</span>
                        <span style={{ color: '#a855f7', fontSize: 48, fontWeight: 'bold' }}>{material.Voltage || 'N/A'}</span>
                    </div>
                </div>
            </div>
        ),
        {
            width: 1200,
            height: 630,
        }
    );
}
