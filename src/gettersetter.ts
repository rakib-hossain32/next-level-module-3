class BankAccount {
 public  readonly userId: number;
   public userName: string;
//    private userBalance: number;
   protected userBalance: number;

    constructor(userId: number, userName: string, userBalance: number){
        this.userId= userId
        this.userName = userName
        this.userBalance= userBalance
    }

    // addBalance(balance: number){
    //     this.userBalance = this.userBalance + balance
    // }

    // setter use kore korte chai
    set addBalance(amount: number){
        this.userBalance = this.userBalance + amount
    }

    // getBalance(){
    //     return this.userBalance
    // }

    // getter use kore get korte chai
    get getBalance(){
      return  this.userBalance
    }

}

// class StudentBankAccount extends BankAccount {
//     test(){
//         this.userBalance
//     }
// }


const account = new BankAccount(11, 'Rakib', 1)

// account.addBalance(222)
// account.addBalance(2)

// console.log(account.getBalance())


account.addBalance = 333
account.addBalance = 33

console.log(account)

console.log(account.getBalance)