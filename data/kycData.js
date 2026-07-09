const { faker } = require('@faker-js/faker');

// Generate 5 synthetic KYC customer records
for (let i = 1; i <= 5; i++) {
  const customer = {
    customerId: faker.string.uuid(),
    fullName: faker.person.fullName(),
    email: faker.internet.email(),
    phone: faker.phone.number(),
    dateOfBirth: faker.date.birthdate({ min: 18, max: 80, mode: 'age' }),
    address: faker.location.streetAddress(),
    city: faker.location.city(),
    country: faker.location.country(),
    passportNumber: faker.string.alphanumeric(9).toUpperCase()
  };

  console.log(customer);
}