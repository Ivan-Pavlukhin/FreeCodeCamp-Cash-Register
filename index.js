function checkCashRegister(price, cash, cid) {
  let amountChange = (cash - price) * 100;
  let status = 'OPEN';
  const cidForFunction = cid.map((e) => [...e]);
  const change = [];
  const currency = [
    ['PENNY', 0.01],
    ['NICKEL', 0.05],
    ['DIME', 0.1],
    ['QUARTER', 0.25],
    ['ONE', 1],
    ['FIVE', 5],
    ['TEN', 10],
    ['TWENTY', 20],
    ['ONE HUNDRED', 100],
  ];

  for (let i = currency.length - 1; i >= 0; i--) {
    if (amountChange / currency[i][1] < 1) {
      continue;
    }

    const amountWithCurrency =
      Math.floor(amountChange / (currency[i][1] * 100)) *
      (currency[i][1] * 100);

    if (cidForFunction[i][1] === 0) {
      continue;
    }

    if (cidForFunction[i][1] * 100 < amountWithCurrency) {
      amountChange -= cidForFunction[i][1] * 100;

      change.push([currency[i][0], cidForFunction[i][1]]);
      continue;
    }

    if (amountWithCurrency === 0) {
      continue;
    }
    change.push([currency[i][0], amountWithCurrency / 100]);
    cidForFunction[i][1] -= amountWithCurrency / 100;
    amountChange -= amountWithCurrency;
  }

  if (amountChange === 0) {
    if (cidForFunction.every((e) => e[1] === 0)) {
      status = 'CLOSED';
      return { status, change: cid };
    }
    return { status, change };
  } else {
    return { status: 'INSUFFICIENT_FUNDS', change: [] };
  }
}

console.log(
  checkCashRegister(19.5, 20, [
    ['PENNY', 1.01],
    ['NICKEL', 2.05],
    ['DIME', 3.1],
    ['QUARTER', 4.25],
    ['ONE', 90],
    ['FIVE', 55],
    ['TEN', 20],
    ['TWENTY', 60],
    ['ONE HUNDRED', 100],
  ])
);
console.log(
  checkCashRegister(19.5, 20, [
    ['PENNY', 1.01],
    ['NICKEL', 2.05],
    ['DIME', 3.1],
    ['QUARTER', 4.25],
    ['ONE', 90],
    ['FIVE', 55],
    ['TEN', 20],
    ['TWENTY', 60],
    ['ONE HUNDRED', 100],
  ])
);
console.log(
  checkCashRegister(3.26, 100, [
    ['PENNY', 1.01],
    ['NICKEL', 2.05],
    ['DIME', 3.1],
    ['QUARTER', 4.25],
    ['ONE', 90],
    ['FIVE', 55],
    ['TEN', 20],
    ['TWENTY', 60],
    ['ONE HUNDRED', 100],
  ])
);
console.log(
  checkCashRegister(19.5, 20, [
    ['PENNY', 0.01],
    ['NICKEL', 0],
    ['DIME', 0],
    ['QUARTER', 0],
    ['ONE', 0],
    ['FIVE', 0],
    ['TEN', 0],
    ['TWENTY', 0],
    ['ONE HUNDRED', 0],
  ])
);
console.log(
  checkCashRegister(19.5, 20, [
    ['PENNY', 0.01],
    ['NICKEL', 0],
    ['DIME', 0],
    ['QUARTER', 0],
    ['ONE', 1],
    ['FIVE', 0],
    ['TEN', 0],
    ['TWENTY', 0],
    ['ONE HUNDRED', 0],
  ])
);
console.log(
  checkCashRegister(19.5, 20, [
    ['PENNY', 0.5],
    ['NICKEL', 0],
    ['DIME', 0],
    ['QUARTER', 0],
    ['ONE', 0],
    ['FIVE', 0],
    ['TEN', 0],
    ['TWENTY', 0],
    ['ONE HUNDRED', 0],
  ])
);
