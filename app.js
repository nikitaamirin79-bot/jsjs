const balance = 1500;
const bonusBalance = 90;
const isBanned = true;
const isExist = true;
const isSelling = true;

const canBuy = (balance > 1000 || bonusBalance > 100) 
    && (isBanned == !false) 
    && (isExist == !false) 
    && (isSelling == !false);

console.log(`Могу купить: ${canBuy ? 'да' : 'нет'}`); 
