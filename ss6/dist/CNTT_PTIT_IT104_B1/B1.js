class Shape {
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
    ;
}
class Rectangle extends Shape {
    constructor(name, width, height) {
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize() {
        return this.width * this.height;
    }
}
const r = new Rectangle("Rectangle", 50, 60);
console.log(r.getName());
console.log(r.getSize());
