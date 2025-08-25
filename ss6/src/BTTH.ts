interface IAnimal {
  name: string;
  age: number;
  category: string | number | boolean;
  sound(): string;
  getDetail(): string;
  move(): string;
  feed(): string;
}
abstract class Animal implements IAnimal {
  name: string;
  age: number;
  category: string | number | boolean;
  constructor(name: string, age: number, category: string | number | boolean) {
    this.name = name;
    this.age = age;
    this.category = category;
  }
  sound(): string {
    return ``;
  }
  getDetail(): string {
    return ``;
  }
  move(): string {
    return ``;
  }
  feed(): string {
    return ``;
  }
}
class Bird extends Animal {
  private wingSpan: string | number;
  constructor(name: string, age: number, wingSpan: string | number) {
    super(name, age, wingSpan);
    this.name = name;
    this.age = age;
    this.wingSpan = wingSpan;
  }
  move(): string {
    return `${this.name} phải Bay`;
  }
}
class Mammal extends Animal {
  private furColor: string;
  constructor(name: string, age: number, furColor: string) {
    super(name, age, furColor);
    this.name = name;
    this.age = age;
    this.furColor = furColor;
  }
  move(): string {
    return `${this.name} phải Chạy`;
  }
  setFurColor(new_furColor:string):void{
    this.furColor = new_furColor;
  }
  getFurColor():string{
    return `Màu lông : ${this.furColor}`
  }
}
class Reptile extends Animal {
  private venomous: boolean;
  constructor(name: string, age: number, venomous: boolean) {
    super(name, age, venomous);
    this.name = name;
    this.age = age;
    this.venomous = venomous;
  }
  move(): string {
    return `${this.name} phải Bò`;
  }
}
let animals = [
  new Bird("Cò", 2, 4),
  new Mammal("Chó", 4, "Đen"),
  new Reptile("Rắn", 3, true),
];
animals.forEach((animal) =>{
    console.log(animal.move());
})