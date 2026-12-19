import {assets as TIMELINE} from '../component/timeline_asset.js';
import * as DOCUMENT from './data-cv.js';
import DATA, {C, D, S, T} from './_data.js';
import {reload} from './store.js';

console.log('[SEEDER WORKER] Module initialized');

self.onmessage = async ({data: version}) => {

    console.log('[SEEDER WORKER] Provisioning version:', version);

    try {

        await reload({

            item: DATA,

            asset: Object.entries({
                C,
                D,
                S,
                T,
                TIMELINE,
                VERSION: version,
                DOCUMENT: {...DOCUMENT},
            }).map(([key, value]) => ({key, value}))

        });

        self.postMessage({
            success: true,
            count: DATA.length
        });

    } catch (error) {

        console.log('[SEEDER WORKER] XXX -- ERROR:', error);

        self.postMessage({
            success: false,
            error: String(error)
        });
    }
};