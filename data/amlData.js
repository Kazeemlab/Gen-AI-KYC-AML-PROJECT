const { faker } = require('@faker-js/faker');

// Generate 5 synthetic AML transactions
for (let i = 1; i <= 5; i++) {
  const transaction = {
    transactionId: faker.string.uuid(),
    senderName: faker.person.fullName(),
    receiverName: faker.person.fullName(),
    amount: faker.finance.amount(1000, 50000, 2),
    currency: "USD",
    transactionDate: faker.date.recent(),
    senderCountry: faker.location.country(),
    receiverCountry: faker.location.country(),
    paymentMethod: faker.helpers.arrayElement([
      "Bank Transfer",
      "Wire Transfer",
      "Credit Card",
      "Cash Deposit"
    ]),
    riskLevel: faker.helpers.arrayElement([
      "Low",
      "Medium",
      "High"
    ])
  };

  console.log(transaction);
}