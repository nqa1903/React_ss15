// abstract : ẩn đi những thông tin quan trọng và chỉ hiển thị những thông tin cần thiết
class Product {
    setPrice() { }
    ;
}
// 1 class khi kế thừa 1 class abstract thì phải triển khai các method abstract
class Iphone extends Product {
    getInfo() {
        return ``;
    }
    ;
    //override phương thức
    setPrice() {
    }
}
const std = {
    name: "Minh",
    age: 20,
    address: "Hanoi",
    getInfo() {
        return `${this.name} = ${this.age}`;
    },
};
class A {
    getInfo() {
        return ``;
    }
    ;
}
