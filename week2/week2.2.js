// week 1.2 

{
// classes in js
    class Rectangle{
        constructor(width,height,color){
            this.width = width;
            this.height = height;
            this.color = color;
        }

        area() {
            const area = this.width * this.height;
            return area;
        }

        paint() {
            console.log(`Painting with color ${this.color}`);
        }

        destroy(){
            
        }
    }


    const rect =  new Rectangle(2,4);
    const area = rect.area();
    // console.log(area);

}

const date = new Date();
// console.log(date.toISOString());

{
// promise and callback
    //callbacks

    function add(a,b,callback){
        console.log("sum is " + (a+b) );
        callback();
    }

    function display(){
        console.log("this is callback")
    }

    // add(2,3,display);

    // promise 

    let promise  = new Promise(function (resolve,reject){
        if(0==0){
            resolve();
        }
        else{
            reject();
        }
    })


    promise.then(
        function(){
            // console.log("resolve");
        }
    )
    .catch(function(){
        // console.log("reject");
    })


}