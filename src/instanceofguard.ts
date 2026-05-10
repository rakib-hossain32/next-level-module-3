//oop : instance of type fuard / type narrowing

class Person {
    name: string;

    constructor(name: string) {
        this.name = name
    }

    getSleep(numOfHours: number) {
        console.log(`${this.name} doinik ${numOfHours} ghonta gumai`)
    }


}

class Student extends Person {
    constructor(name: string) {
        super(name)
    }


    doStudy(numOfHours: number) {
        console.log(`${this.name} doinik ${numOfHours} study kore`)
    }
}

class Teacher extends Person {
    constructor(name: string) {
        super(name)
    }

    takeClass(numOfHours: number) {
        console.log(`${this.name} doinik ${numOfHours} class nei`)
    }

}

// function guard

const isStudent = (user: Person) => { 
    return user instanceof Student
 }

 const isTeacher = (user: Person) => { 
    return user instanceof Teacher
  }

const getUserInfo = (user: Person) => { 

    if (isTeacher(user)) {
        user.takeClass(5)
    } else if ( isStudent(user)){
        user.getSleep(3)
    }else {
        user.getSleep(14)
    }
    
 }


 const student1 = new Student("Mr. Student")
 const teacher1 = new Student("Mr. Teacher")
 const persone1 = new Person('Rakib')

 getUserInfo(persone1)
//  getUserInfo(teacher1)
