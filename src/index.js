import {createItem} from "./services/item.js";
import {
    addItem,
    applyDiscount, checkout,
    removeItem,
    showSummary,
    updateItem
} from "./services/cart.js";

const myCart = [];

const item1 = await createItem({ name: 'Notebook', price: 1000, quantity: 1} )
const item2 = await createItem({name: 'Mouse', price: 50, quantity: 2})
const item3 = await createItem({name: 'Keyboard', price: 80, quantity: 5})
const item4 = await createItem({name: 'Monitor', price: 300, quantity: 2})
const item5 = await createItem({name: 'Headset', price: 150, quantity: 3})

await addItem(myCart, item1);
await addItem(myCart, item2);
await addItem(myCart, item3);
await addItem(myCart, item4);
await addItem(myCart, item5);

await updateItem(myCart, item3, 3)
console.log(await showSummary(myCart));

await removeItem(myCart, item3);
console.log(await showSummary(myCart));

 await applyDiscount(myCart, 0.1);
console.log(await showSummary(myCart));

console.log(await checkout(myCart));