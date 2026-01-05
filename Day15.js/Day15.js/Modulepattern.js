const itemModule = (function () {
    let items = [];

    return {
        addItem: function (item) {
            items.push(item);
        },
        removeItem: function (item) {
            items = items.filter(i => i !== item);
        },
        listItems: function () {
            console.log(items);
        }
    };
})();

itemModule.addItem("Pen");
itemModule.addItem("Book");
itemModule.listItems();
itemModule.removeItem("Pen");
itemModule.listItems();
