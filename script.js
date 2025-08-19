

const  user ={
    name: "john",
    balance: 1000,
    add: function(amount) {
      return  this.balance += amount;
    },
    subtract: function(amount) {
      return  this.balance -= amount;
      if (this.balance < 0) {
        this.balance = 0;
      }
      else {
        this.balance = this.balance;
      }

}
}

console.log(user);
console.log(user.add(1000));
console.log(user.subtract(10000));
console.log(user.balance);
