// oop - class - object-oriented programming


class Animal { 
    // name: string;
    // sound: string;
    // spicies: string;

    constructor(public name: string, public sound: string, public spicies: string) { 
        // this.name = name;
        // this.sound = sound;
        // this.spicies = spicies;
    }

    makeSound() {
        console.log(this.sound);
    }
}

const dog = new Animal("dog", "woof", "mammal");

console.log(dog.name);
dog.makeSound();