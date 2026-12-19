import { Filter, SUBJECTS } from './filter.js';
//jer kategoriit filtravs, mere saxelit edzebs
export function filterPaintings(list, choice, text, favorites = []) {
    const query = text.trim().toLowerCase();
    let result = list;
    if (choice === Filter.Favorites) {
        result = list.filter((painting) => favorites.includes(painting.title));
    }
    else if (choice !== Filter.All) {
        result = list.filter((painting) => painting.category === choice);
    }
    return result.filter((painting) => painting.title.toLowerCase().includes(query));
}
export function sortPaintings(list, order) {
    const copy = list.slice(); //asli, radgan sort namdvil masivs cvlis
    if (order === 'az') {
        copy.sort((a, b) => a.title.localeCompare(b.title));
    }
    else if (order === 'za') {
        copy.sort((a, b) => b.title.localeCompare(a.title));
    }
    return copy;
}
//abrunebs wyvilebs (tuple), magalitad ['animals', 3]
export function countBySubject(list) {
    return SUBJECTS.map((subject) => {
        const found = list.filter((painting) => painting.category === subject);
        return [subject, found.length];
    });
}
//shemtxveviti indexi, romelic winas ar emtxveva
//generic <T>, nebismieri tipis masivze mushaobs
export function randomIndex(list, previous = -1) {
    if (list.length < 2)
        return list.length - 1;
    let index;
    do {
        index = Math.floor(Math.random() * list.length);
    } while (index === previous);
    return index;
}
