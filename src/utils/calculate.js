export function calculateTotals(data) {
  let totalInflow = 0;       
  let totalOutflow = 0;     
  let buyCount = 0;          
  let sellCount = 0;         

  data.forEach((user) => {
    user.transactions.forEach((tx) => {
      if (tx.type === 'buy') {
        totalInflow += tx.amount;
        buyCount += 1;
      } else if (tx.type === 'sell') {
        totalOutflow += tx.amount;
        sellCount += 1;
      }
    });
  });

  const inflowInCr = +(totalInflow / 10000000).toFixed(2);
  const outflowInCr = +(totalOutflow / 10000000).toFixed(2);

  return { inflowInCr, outflowInCr, buyCount, sellCount };
}
