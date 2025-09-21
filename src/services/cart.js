//Casos de uso do carrinho de compras

export async function addItem(user, item) {
    console.log(`Adicionando item: ${item.name}`);
    return user.push(item);
}

export async function removeItem(user, item) {
    console.log(`Removendo item: ${item.name}`);
    return user.splice(user.indexOf(item), 1);
}

export async function listItems(user) {
    return user.map(item => ({
        name: item.name, price: item.price,
    }));
}

export async function updateItem(user, item, newQuantity) {
    console.log(`Atualizando quantidade de ${item.name} para ${newQuantity}`);
    const index = user.indexOf(item);
    if (index !== -1) {
        user[index].quantity = newQuantity;
    }
}

export async function applyDiscount(user, discount) {
    console.log(`Aplicando desconto de ${discount * 100}%`);
    user.forEach(item => {
        item.price = item.price * (1 - discount);
        item.subtotal = () => item.price * item.quantity;
    });
}

export async function showSummary(user) {
    const summary = user.map(item => ({
        name: item.name, price: item.price, quantity: item.quantity, subtotal: item.subtotal()
    }));
    return `
    ====Gerando resumo do carrinho====
    ${summary.map(item => `
        - ${item.name}: R$${item.price.toFixed(2)} x ${item.quantity} = R$${item.subtotal.toFixed(2)}
    `).join('')}
    Total: R$${(await getTotal(user)).toFixed(2)}
    `;
}

export async function getTotal(user) {
    return user.reduce((total, item) => total + item.subtotal(), 0);
}

export async function checkout(user) {
    const total = await getTotal(user);
    await clearCart(user);
    return `Compra finalizada! Total pago: R$${total.toFixed(2)}`;
}

export async function clearCart(user) {
    return user.splice(0, user.length);
}