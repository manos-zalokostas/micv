import {BASEPATH} from "/src/service/env";

export default function () {

    const parts = window.location.pathname
        .split("/")
        .filter(Boolean);

    const [base, type, id] = parts;

    if (base !== BASEPATH) return null;

    if (type === 'document' && parts.length === 2) {
        return {type: 'document'};
    }

    if (parts.length !== 3) return null;

    if (type === 'project') {
        return {type, id: id.toUpperCase()};
    }

    if (type === 'tool') {
        return {type, id: decodeURIComponent(id)};
    }

    return null;
}