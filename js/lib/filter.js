//enum, rcheuli filtris mnishvnelobebi
export var Filter;
(function (Filter) {
    Filter["All"] = "all";
    Filter["Favorites"] = "favorites";
})(Filter || (Filter = {}));
//freeze, rom masivi ver sheicvalos
export const SUBJECTS = Object.freeze([
    'animals',
    'portraits',
    'everyday',
]);
