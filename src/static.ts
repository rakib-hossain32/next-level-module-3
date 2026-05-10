// static

class Counter {
    // count: number = 0
   static count: number = 0

    // increment(){
    //     return (this.count = this.count + 1)
    // }
    // increment(){
    //     return (Counter.count = Counter.count + 1)
    // }
   static increment(){
        return (Counter.count = Counter.count + 1)
    }
    // devrement(){
    //     return (this.count = this.count - 1)
    // }
    // devrement(){
    //     return (Counter.count = Counter.count - 1)
    // }
   static devrement(){
        return (Counter.count = Counter.count - 1)
    }
}

// const instance1 = new Counter()

// console.log(instance1.increment())
// console.log(instance1.increment())
// console.log(instance1.increment())

// const instance2 = new Counter()

// console.log(instance2.increment())
// console.log(instance2.increment())
// console.log(instance2.increment())

console.log(Counter.increment())
console.log(Counter.increment())
console.log(Counter.increment())
console.log(Counter.increment())