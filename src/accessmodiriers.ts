// access >> modify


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

    addBalance(balance: number){
        this.userBalance = this.userBalance + balance
    }
}

class StudentBankAccount extends BankAccount {
    test(){
        this.userBalance
    }
}


const account = new BankAccount(11, 'Rakib', 1)

account.addBalance(222)
account.addBalance(2)

console.log(account)

