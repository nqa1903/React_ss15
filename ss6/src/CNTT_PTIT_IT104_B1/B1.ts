abstract class Shape{
    name:string;
    constructor(name:string){
        this.name = name;
    }
    getName():string{
        return this.name;
    };
    abstract getSize():number;
}

class Rectangle extends Shape{
    width : number;
    height : number;
    constructor(name:string , width:number , height:number){
        super(name);
        this.width = width;
        this.height = height;
    }
    getSize(): number {
        return this.width * this.height;
    }
}

const r = new Rectangle("Rectangle" , 50 , 60);
console.log(r.getName());
console.log(r.getSize());