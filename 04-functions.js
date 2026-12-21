function sum(a, b) {
    return a+b;
}

console.log(sum(10, 10)); // 20

function product(a, b) {
   return a*b 
}

console.log(product(12, 12));

const bigProduct = product(5355, 134562);
console.log(bigProduct);

setTimeout(function (){
    console.log("Hey! You rock!!!");
}, 1000);  // set time out llama a la function para usarla luego de los 1000 ticks

setTimeout(() => console.log("Hey! You rock!!!"), 1000); /* 
            arrow function, se puede usar para escribir menos codigo
            no se puede usar en todos los contextos*/

/*las funciones tienen que incluir nomnbre 
por ejemplo sum o product, lo que va dentro 
de los () son los parametros, lo que va dentro
de los {} es la logica */ 
