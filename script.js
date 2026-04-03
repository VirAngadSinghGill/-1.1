var animal=["Chicken", "Sheep", "Pig", "Horse", "Hen"];
document.write(animal+"<br>");
document.write(animal.sort()+"<br>");
document.write(animal.reverse()+"<br>");
document.write(animal.join(' ')+"<br><br>");

var av=[20, 80, 40, 60];

function averageadd(a,b,c,d) {
    return a+b+c+d;
}
function average(a,b,c,d) {
    return averageadd(a,b,c,d) / 4
}
let result = average(av)
document.write("The average - which is in a array - of 20, 80, 40 and 60 is " + result + "<br><br>");

var text = animal + av;

document.write("If we combine the two arrays; animal and av, we get: " + text + "<br><br>");

var ab=[20, 65, 100, 60, 12.5]

function addArray(a,b,c,d,e) {
    return a+b+c+d+e;
}
let result2 = addArray(20, 65, 100, 60, 12.5);
document.write(result2);