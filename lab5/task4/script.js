const shopMap = new Map();
const ordersSet = new Set();
const historyWMap = new WeakMap();
const usersWSet = new WeakSet();

let mainUser = { name: "Гість" };
usersWSet.add(mainUser);

const pId = document.getElementById('p-id');
const pName = document.getElementById('p-name');
const pPrice = document.getElementById('p-price');
const pQty = document.getElementById('p-qty');
const btnAddP = document.getElementById('btn-add-p');
const pSearch = document.getElementById('p-search');
const btnSearchP = document.getElementById('btn-search-p');
const pDel = document.getElementById('p-del');
const btnDelP = document.getElementById('btn-del-p');
const pOrderId = document.getElementById('p-order-id');
const btnOrderP = document.getElementById('btn-order-p');
const shopView = document.getElementById('shop-view');

function showShop() {
    let out = "";
    shopMap.forEach((val, key) => {
        out += `ID: ${key} | ${val.name} | Ціна: ${val.price} грн | К-сть: ${val.quantity}\n`;
    });
    shopView.textContent = out || "Порожньо";
}

btnAddP.addEventListener('click', () => {
    let id = pId.value.trim();
    let name = pName.value.trim();
    let price = parseFloat(pPrice.value);
    let quantity = parseInt(pQty.value);

    if(!id || !name || isNaN(price) || isNaN(quantity)) {
        alert("Заповніть усі поля коректно!");
        return;
    }

    let item;

    if (shopMap.has(id)) {
        item = shopMap.get(id);
        item.name = name;
        item.price = price;
        item.quantity = quantity;
    } else {
        item = { name, price, quantity };
        shopMap.set(id, item);
    }

    if (!historyWMap.has(item)) {
        historyWMap.set(item, []);
    }
    historyWMap.get(item).push("Змінено: " + new Date().toLocaleTimeString());

    console.log(`Історія для товару ${item.name}:`, historyWMap.get(item));

    showShop();
    
    pId.value = ''; pName.value = ''; pPrice.value = ''; pQty.value = '';
});

btnDelP.addEventListener('click', () => {
    let id = pDel.value.trim();
    if(shopMap.has(id)) {
        shopMap.delete(id);
        showShop();
        pDel.value = '';
    } else {
        alert("Товар з таким ID не знайдено");
    }
});

btnSearchP.addEventListener('click', () => {
    let text = pSearch.value.toLowerCase().trim();
    if(!text) return;

    let found = null;
    let foundId = null;

    shopMap.forEach((val, key) => {
        if(val.name.toLowerCase().includes(text)) {
            found = val;
            foundId = key;
        }
    });

    if(found) {
        alert(`Знайдено!\nID: ${foundId}\nНазва: ${found.name}\nЦіна: ${found.price} грн\nКількість: ${found.quantity} шт.`);
    } else {
        alert("Товар не знайдено");
    }
    pSearch.value = '';
});

btnOrderP.addEventListener('click', () => {
    let id = pOrderId.value.trim();
    
    if(shopMap.has(id)) {
        let item = shopMap.get(id);
        
        if(item.quantity > 0) {
            item.quantity -= 1;
            
            ordersSet.add({ time: Date.now(), prodId: id, user: mainUser });
            
            alert(`Успішно куплено 1 шт. "${item.name}"!`);
            showShop();
            pOrderId.value = '';
        } else {
            alert("Немає в наявності на складі!");
        }
    } else {
        alert("Товар з таким ID не існує");
    }
});