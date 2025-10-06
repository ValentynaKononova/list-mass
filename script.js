let listOfProduct = [
  { name: 'Хліб', guantity: 2, bought: false, price: 25, sum: 50 },
  { name: 'Сік', guantity: 1, bought: false, price: 80, sum: 80 },
  { name: 'Картопля', guantity: 3, bought: true, price: 15, sum: 45 },
  { name: 'Масло', guantity: 1, bought: false, price: 85, sum: 85 },
  { name: 'Молоко', guantity: 2, bought: false, price: 40, sum: 80 },
];

function showList() {
  let b = [];
  let notBought = [];
  for (let i = 0; i < listOfProduct.length; i++) {
    if (listOfProduct[i].bought) {
      b.push(listOfProduct[i]);
    } else {
      notBought.push(listOfProduct[i]);
    }
  }
  let resalt = notBought.concat(b);
  return resalt;
}

console.log(showList());

function buyProdact(prodact) {
  for (let i = 0; i < listOfProduct.length; i++) {
    if (listOfProduct[i].name.toLowerCase() === prodact.toLowerCase()) {
      listOfProduct[i].bought = true;

    }
  }
  return listOfProduct;
}

console.log(buyProdact('молоко'));

function deleteProdact(prodact) {
  let newListOfProduct = [];
  for (let i = 0; i < listOfProduct.length; i++) {
    if (listOfProduct[i].name.toLowerCase() !== prodact.toLowerCase())
      newListOfProduct.push(listOfProduct[i]);
  }

  listOfProduct = newListOfProduct;
  return listOfProduct;
}

deleteProdact('хліб');
console.log(showList());
console.log("предполагаемая сумма покупок: " + getSumAllOfProdact() + "грн");


function addPurchase(name, guantity, price) {
  let found = false;
  for (let i = 0; i < listOfProduct.length; i++) {
    if (listOfProduct[i].name.toLowerCase() === name.toLowerCase()) {
      listOfProduct[i].guantity += 1;
      listOfProduct[i].bought = true;
      listOfProduct[i].sum = listOfProduct[i].price * listOfProduct[i].guantity;
      found = true
    }
  }

  if (!found) {
    listOfProduct.push({
      name: name,
      guantity: guantity,
      bought: true,
      price: price,
      sum: guantity * price
    })
  }
  return listOfProduct;
}

console.log(addPurchase('Цукор', 3, 27));

console.log(showList());


function getSumAllOfProdact() {
  let sumAllOfProdact = 0;
  for (let i = 0; i < listOfProduct.length; i++) {
    sumAllOfProdact += listOfProduct[i].sum;
  }
  return sumAllOfProdact;
}

console.log("потрачено: " + getSumAllOfProdact() + "грн");

function getSumOfNotBoughtProdact() {
  let sumOfNotBoughtProdact = 0;
  for (let i = 0; i < listOfProduct.length; i++) {
    if (!listOfProduct[i].bought) {
      sumOfNotBoughtProdact += listOfProduct[i].sum;
    }
  }
  return sumOfNotBoughtProdact;
}

console.log("не потрачено:  " + getSumOfNotBoughtProdact() + "грн");
