const data = {
  user: {
    name: 'Bob',
    address: {
      city: 'NYC'
    }
  }
};
const {
    user: {
        address: {city}
    }
} = data;
console.log(city);