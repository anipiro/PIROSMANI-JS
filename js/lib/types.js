// Shared types for the gallery logic (lecture 8: TypeScript).
// Enum: filter choices that are not a subject.
export var Filter;
(function (Filter) {
    Filter["All"] = "all";
    Filter["Favorites"] = "favorites";
})(Filter || (Filter = {}));
