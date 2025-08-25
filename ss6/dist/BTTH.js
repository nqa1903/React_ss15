class Animal {
    constructor(name, age, category) {
        this.name = name;
        this.age = age;
        this.category = category;
    }
    sound() {
        return ``;
    }
    getDetail() {
        return ``;
    }
    move() {
        return ``;
    }
    feed() {
        return ``;
    }
}
class Bird extends Animal {
    constructor(name, age, wingSpan) {
        super(name, age, wingSpan);
        this.name = name;
        this.age = age;
        this.wingSpan = wingSpan;
    }
    move() {
        return `${this.name} phải Bay`;
    }
}
class Mammal extends Animal {
    constructor(name, age, furColor) {
        super(name, age, furColor);
        this.name = name;
        this.age = age;
        this.furColor = furColor;
    }
    move() {
        return `${this.name} phải Chạy`;
    }
    setFurColor(new_furColor) {
        this.furColor = new_furColor;
    }
    getFurColor() {
        return `Màu lông : ${this.furColor}`;
    }
}
class Reptile extends Animal {
    constructor(name, age, venomous) {
        super(name, age, venomous);
        this.name = name;
        this.age = age;
        this.venomous = venomous;
    }
    move() {
        return `${this.name} phải Bò`;
    }
}
let animals = [
    new Bird("Cò", 2, 4),
    new Mammal("Chó", 4, "Đen"),
    new Reptile("Rắn", 3, true),
];
animals.forEach((animal) => {
    console.log(animal.move());
});
