import {StoreAsset} from "/src/indexdb";

let ready;

const initialized = new Promise(resolve => {
    ready = resolve;
});

export const Cache = {

    asset: null,

    async get(key, subkey) {
        await initialized;
        const value = Cache.asset[key];
        return subkey === undefined
            ? value
            : value?.[subkey];
    },


    async ready() {
        await initialized;
    }

};

export default {

    async init() {

        if (!Cache.asset) {
            Cache.asset = await StoreAsset.all();
        }

        ready();
    }
};