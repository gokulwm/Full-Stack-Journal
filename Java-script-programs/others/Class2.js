class Vehicle
{
    constructor(color, wheel)
    {
        this.color = color;
        this.wheel = wheel;
    }
    show()
    {
        console.log("The Vehicle has", this.wheel, "wheels");
        console.log("Its color is", this.color);
    }
}

class TwoWheeler extends Vehicle
{
    constructor(color, type)
    {
        super(color, 2);
        this.type = type;
    }
    //@override
    show()
    {
        super.show();
        console.log("Its type is", this.type);
    }
}

let v1 = new TwoWheeler("white", "Bike");
v1.show();

/*let v2 = Object.create(Vehicle("black", 4));
v2.show(); // check this out*/

class Bike extends TwoWheeler
{
    constructor(c, type)
    {
        /*this.type = type;
        super(c, type);*/ //not possible
        super(c, type);
        this.type = type;
    }
    show(){
        super.show();
    }
}

let v3 = new Bike("Green", "Bike");
v3.show();