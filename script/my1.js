if (confirm("Почати тестування?")) {
  const pricesHistory = arrRandomPrices(12, 1, 10000);
  function arrRandomPrices(length, min, max) {
    let arr = [];
    for (let i = 0; i < length; i++) {
      let num = min + Math.floor(Math.random() * (max - min + 1));
      arr.push(num);
    }
    return arr;
  }
  document.write(`згенеровані ціни: ${pricesHistory} <br>`);
  document.write('<br>');
  // 1)Сформувати новий масив, у якому є тільки ті, що більші за 1000 грн.
  const pricesOver1000 = pricesHistory.filter((price) => price > 1000);
  document.write(
    `1)Сформувати новий масив, у якому є тільки ті, що більші за 1000 грн: ${pricesOver1000} <br>`
  );
  // 2)Сформувати новий масив, у якому є номери тільки тих, що більші за 1000 грн.
  const indexesOver1000 = pricesHistory
    .map((price, index) => (price > 1000 ? index : -1))
    .filter((index) => index !== -1);
  document.write(
    `2)Сформувати новий масив, у якому є номери тільки тих, що більші за 1000 грн: ${indexesOver1000} <br>`
  );
  // 3)Сформувати список з тих цін, які більші за попереднє значення
  const pricesGreaterThanPrevious = pricesHistory.filter(
    (price, index, baseArr) => index > 0 && price > baseArr[index - 1]
  );
  document.write(
    `3)Сформувати список з тих цін, які більші за попереднє значення: ${pricesGreaterThanPrevious} <br>`
  );
  // 4)Сформувати новий масив, що міститиме значення цін у відсотках стосовно максимального
  const maxPrice = pricesHistory.reduce((prevMax, price) =>
    price > prevMax ? price : prevMax
  );
  const percentsPrices = pricesHistory.map((price) =>
    ((price / maxPrice) * 100).toFixed(2)
  );
  document.write(
    `4)Сформувати новий масив, що міститиме значення цін у відсотках стосовно максимального: ${percentsPrices} <br>`
  );
  // 5)Підрахувати кількість змін цін
  const countsOfPricesChanges = pricesHistory.reduce(
    (prevCount, price, index, baseArr) =>
      index > 0 && price !== baseArr[index - 1] ? (prevCount += 1) : prevCount,
    0
  );
  document.write(
    `5)Підрахувати кількість змін цін: ${countsOfPricesChanges} <br>`
  );
  // 6)Визначити, чи є ціна, що менше 1000
  if (pricesHistory.some((price) => price < 1000))
    document.write("6)Визначити, чи є ціна, що менше 1000: так <br>");
  else document.write("6)Визначити, чи є ціна, що менше 1000: ні <br>");
  // 7)Визначати, чи усі ціни більше за 1000
  if (pricesHistory.every((price) => price > 1000))
    document.write("7)Визначати, чи усі ціни більше за 1000: так <br>");
  else document.write("7)Визначати, чи усі ціни більше за 1000: ні <br>");
  // 8)Підрахувати кількість цін, що більше за 1000
  const countsPricesOver1000 = pricesHistory.reduce(
    (prevCount, price) => (price > 1000 ? prevCount + 1 : prevCount),
    0
  );
  document.write(
    `8)Підрахувати кількість цін, що більше за 1000: ${countsPricesOver1000} <br>`
  );
  // 9)Підрахувати суму цін, що більше за 1000
  const sumPricesOver1000 = pricesHistory.reduce(
    (prevSum, price) => (price > 1000 ? prevSum + price : prevSum),
    0
  );
  document.write(
    `9)Підрахувати суму цін, що більше за 1000: ${sumPricesOver1000} <br>`
  );
  // 10)Знайти першу ціну, що більше за 1000
  const firstPricesOver1000 = pricesHistory.find((price) => price > 1000);
  document.write(
    `10)Знайти першу ціну, що більше за 1000: ${firstPricesOver1000} <br>`
  );
  // 11)Знайти індекс першої ціни, що більше за 1000
  const firstIndexOver1000 = pricesHistory.findIndex((price) => price > 1000);
  document.write(
    `11)Знайти індекс першої ціни, що більше за 1000: ${firstIndexOver1000} <br>`
  );
  // 12)Знайти останню ціну, що більше за 1000
  const lastPricesOver1000 = pricesHistory.findLast((price) => price > 1000);
  document.write(
    `12)Знайти останню ціну, що більше за 1000: ${lastPricesOver1000} <br>`
  );
  // 13)Знайти індекс останньої ціни, що більше за 1000
  const lastIndexOver1000 = pricesHistory.findLastIndex(
    (price) => price > 1000
  );
  document.write(
    `13)Знайти індекс останньої ціни, що більше за 1000: ${lastIndexOver1000} <br>`
  );
}
