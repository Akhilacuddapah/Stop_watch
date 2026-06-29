
/*
function outer(){
    var cache={};
    return function inner(num){
        if(cache[num]){
            console.log("from cache");
            return cache[num];
        }
        console.log("from calculation");
        var res=num*num;
        cache[num]=res;
        return res;
    }
}
var result=outer();
console.log(result(5));
console.log(result(6));
console.log(result(5));
*/


/*
function outer(){
    var cache={};
    return function add(a,b){
        let key= a + "," +b;
        if(cache[key]){
            console.log("from cache");
            return cache[key];
        }
        console.log("from calculation");
        var res=a+b;
        cache[key]=res;
        return res;
    }
}
var result=outer();
console.log(result(2,3));
console.log(result(2,3));
console.log(result(4,3));
*/


function outer(){
    var cache={};
    return function inner(a,b){
        let key=a+","+b;
        if(cache[key]){
            console.log("from cache");
            return cache[key];
        }
        console.log("from calculation");
        var res=a+b;
        cache[key]=res;
        return res;
    }
}
let result=outer();

let obj={
    name:"addition:"
    };

function display(a,b){
    console.log(this.name);
    console.log(result(a,b));
}
display.call(obj,2,3);
display.apply(obj,[2,3]);
display.call(obj,4,5);


