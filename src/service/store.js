/**
 *
 * @param data
 * @returns {[]}
 */
export const parseDomainSection = (data) => {

    let sections = data.map(o => o.section);
    sections = Array.from(new Set(sections));

    let pack = [];
    sections.forEach(str => {
        let a = data.reduce((acc, o) => {
            if (o.section === str) acc[1].push([o.id, o.title]);
            return acc;
        }, [str, []])
        pack.push(a);
    })

    return pack;
}


const orderProjects = (data) => {
    return [...data].sort((a, b) =>
        b.id.localeCompare(a.id, undefined, {numeric: true})
    );
}



export const groupTools = (data) => {
    let pack = orderProjects(data)
        .map(o => Array.isArray(o.tools) ? o.tools : []);

    return [...new Set(pack.flat())];
}

export const groupProjects = (data) => {
    return orderProjects(data)
        .map(o => [o.id, o.title, o.shots?.[0], o.id]);
}

export const groupByTool = (tools) => {
    return orderProjects(tools)
        .map(item => [item.id, item.title]);
}

export const parseDomain = (data) => {
    return orderProjects(data);
}