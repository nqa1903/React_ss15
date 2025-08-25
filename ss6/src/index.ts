// abstract : ẩn đi những thông tin quan trọng và chỉ hiển thị những thông tin cần thiết
abstract class Product{
    // có thể chứa method thường và method abstract
    abstract getInfo():string;
    
    setPrice():void{};
}
// 1 class khi kế thừa 1 class abstract thì phải triển khai các method abstract
class Iphone extends Product{
    getInfo(): string {
        return ``
    };
    //override phương thức
    setPrice(): void {
        
    }
}

// interface : giống như 1 bản hợp đồng mà các bên phải tuân theo

interface Student{
    name : string;
    age : number;
    address : string;
    getInfo():string;
}

interface Email{
    email : string;
    phone : string;
}

const std:Student = {
    name : "Minh",
    age : 20,
    address : "Hanoi",
    getInfo():string{
        return `${this.name} = ${this.age}`
    },
}

class A implements Student , Email{
    name : string;
    age : number;
    address: string;
    getInfo(): string{
        return ``;
    };
    email: string;
    phone: string;
}