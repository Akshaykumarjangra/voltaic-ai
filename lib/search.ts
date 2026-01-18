import Fuse from 'fuse.js';
import { BatteryMaterial } from './validator';

const options = {
    includeScore: true,
    keys: [
        { name: 'Material_Name', weight: 2 },
        { name: 'title', weight: 1 },
        'Voltage',
        'Capacity_mAh_g'
    ],
    threshold: 0.4, // Fuzzy tolerance (0.0 = exact, 1.0 = match anything)
    distance: 100,
};

export class KnowledgeEngine {
    private fuse: Fuse<BatteryMaterial>;

    constructor(data: BatteryMaterial[]) {
        this.fuse = new Fuse(data, options);
    }

    telepathicSearch(query: string) {
        if (!query) return [];

        const results = this.fuse.search(query);
        return results.map(r => r.item);
    }
}
