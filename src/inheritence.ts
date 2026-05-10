class Student { 
    name: string;
    age: number;
    address: string;

    constructor(name: string, age: number, address: string) { 
        this.name = name;
        this.age = age;
        this.address = address;
    }

    getSleep(numberOfHours: number) { 
        console.log(`${this.name} ${numberOfHours} ghonta ghumai`)
    }
}

const student1 = new Student('Mr. Fakibaj', 23, 'Dhaka');

student1.getSleep(15)

