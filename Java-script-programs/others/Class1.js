class Car
{
    /*constructor(Color, Brand)
    {
        this.Color = Color;
        this.Brand = Brand;
    }*/
    //var Color, Brand;
    show = function(){
        this.mine = true;
        console.log("Colour of the Car : ", this.Color, "\nBrand of the Car : ", this.Brand);
    }
    get(a, b)
    {
        this.Color = a;
        this.Brand = b;
    }
};

var c1 = new Car("Red", "BMW");
c1.show();
c1.get("Black", "Thar");
c1.show();

let c2 = c1;  //passed by reference, reference is copied
c2.Brand = "kjncekjnc";
c1.show();
c2.show();
console.log(c1.mine)