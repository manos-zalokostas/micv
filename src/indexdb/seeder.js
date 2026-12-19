import Store from './store.js';

const DATA_VERSION = 5;


export default {

    async init() {

        const assets = await Store('asset');

        const version = await assets.query('VERSION');

        if (version?.value === DATA_VERSION) return;

        return new Promise((resolve, reject) => {

            const worker = new Worker(
                new URL('./seeder.worker.js', import.meta.url),
                {type: 'module'}
            );

            worker.onmessage = ({data}) => {
                worker.terminate();
                if (!data.success) return reject(new Error(data.error));
                console.log(` > ${data.count} items persisted.`);
                resolve();
            };

            worker.onerror = (error) => {
                worker.terminate();
                reject(new Error(error.message));
            };

            worker.postMessage(DATA_VERSION);
        });
    }
};