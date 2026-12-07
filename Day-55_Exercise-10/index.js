/*
Create a business name generator by combining list of adjectives and shop name and another word


Adjectives:
Crazy 
Amazing
Fire 

Shop Name:
Engine
Foods
Garments

Another Word:
Bros
Limited
Hub
*/



var n1 = Math.floor(Math.random() * 3) + 1;
var n2 = Math.floor(Math.random() * 3) + 1;
var n3 = Math.floor(Math.random() * 3) + 1;

data = {
    'adj' : {'1' : 'Crazy' ,'2' : 'Amazing' ,'3' : 'Fire'},
    'name' : {'1' : 'Engine' ,'2' : 'Foods' ,'3' : 'Garments'},
    'another' : {'1' : 'Bros' ,'2' : 'Limited' ,'3' : 'Hub'}
};

var name = data['adj'][n1] + " " + data['name'][n2] + " " +  data['another'][n3];

console.log(name)

