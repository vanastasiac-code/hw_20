// Завдання 1. Інформація про курс
const course = {
  title: 'Full-stack developer',
  teacher: 'Alona Harnyk',
  students: ['Anastasiia', 'Illia', 'Anna'],
  isActive: true,
  details: {
    duration: '9 month',
    level: 'hard',
    format: 'online',
  },
};

console.log(course.title);
console.log(course.teacher);

console.log(course.details.duration);
console.log(course['details']['duration']);

course.students.push('Alex', 'Olha');

course.isActive = 'false';

course.price = '5000';

course.details.startDate = '1 September';

delete course.details.format;
console.log(course);

// Завдання 2. Об'єкт користувача
const name = 'Anastasiia';
const age = '22';
const city = 'Lviv';
const email = 'anastasiia@gmail.com';

const user = {
  name,
  age,
  city,
  email,
  getInfo() {
    return `${this.name} is ${this.age} years old and lives in ${this.city}.`;
  },
};
console.log(user.getInfo());

// Завдання 3. Управління замовленням

const order = {
  id: 101,
  customer: 'John',
  products: [
    { name: 'Laptop', price: 1200, quantity: 1 },
    { name: 'Mouse', price: 30, quantity: 2 },
    { name: 'Keyboard', price: 80, quantity: 1 },
  ],
  status: 'pending',
  addProduct(name, price, quantity) {
    const newProdust = {
      name,
      price,
      quantity,
    };
    return this.products.push(newProdust);
  },
  changeStatus(newStatus) {
    return (this.status = newStatus);
  },
  getTotalPrice() {
    let total = 0;

    for (const product of this.products) {
      total += product.price * product.quantity;
    }
    return total;
  },
};

order.addProduct('Phone', 140, 3);
console.log(order.products);

order.changeStatus('Succes');
console.log(order);

console.log(order.getTotalPrice());

// Завдання 4. Перебір властивостей об'єкта
const employee = {
  firstName: 'Anna',
  lastName: 'Smith',
  position: 'Developer',
  salary: 3000,
  department: 'IT',
};

for (const key in employee) {
  console.log(key);
  console.log(employee[key]);
}

console.log(Object.keys(employee));
console.log(Object.values(employee));
console.log(Object.entries(employee));

// Завдання 5. Власні та успадковані властивості
const vehicle = {
  wheels: 4,
  fuel: 'petrol',
  maxSpeed: 200,
};

const car = Object.create(vehicle);

car.brand = 'Reno';
car.model = 'Captur';

for (const key in car) {
  console.log(car[key]);
}

for (const key in car) {
  if (car.hasOwnProperty(key)) {
    console.log(car[key]);
  }
}

console.log(car.hasOwnProperty(car.wheels));

// Завдання 6. Налаштування властивостей об'єкта
const account = {
  username: 'developer',
  balance: 1500,
};

Object.defineProperty(account, 'role', {
  value: 'admin',
  writable: false,
  configurable: false,
  enumerable: false,
});

console.log(account);
console.log(Object.keys(account));

account.role = 'student';
console.log(account);

delete account.role;
console.log(account);

console.log(Object.getOwnPropertyDescriptors(account));
