import { faker } from '@faker-js/faker/locale/en';

type User = {
  //id: number;
  title: string;
  email: string;
  customerfullname: string;
  password: string;
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  firstName: string;
  lastName: string;
  company: string; 
  address: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
};

const titles = ['Mr', 'Mrs'];
const countries = ['India', 'United States', 'Canada', 'Australia', 'Israel', 'New Zealand', 'Singapore'];


export function generateSingleUser(): User {
  const day = Math.floor(Math.random() * 30) + 1;
  const year = Math.floor(Math.random() * (1990 - 1980 + 1)) + 1980;
  const title = titles[Math.floor(Math.random() * titles.length)];
  const country = countries[Math.floor(Math.random() * countries.length)];

  return {
    title: title,
    email: faker.string.uuid() + '@example.com',
    customerfullname: faker.person.fullName(),
    password: faker.internet.password(),
    birthDay: day.toString(),
    birthMonth: faker.date.month(),
    birthYear: year.toString(),
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    company: faker.company.name(),
    address: faker.location.streetAddress(),
    address2: faker.location.streetAddress(),
    country: country,
    state: faker.location.state(),
    city: faker.location.city(),
    zipcode: faker.location.zipCode(),
    mobileNumber: faker.phone.number(),
  };
}