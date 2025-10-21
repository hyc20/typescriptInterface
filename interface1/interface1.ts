interface Person1 {
  name : string;
  age : number;
}

// function hello1(person:{name: string, age:number} ):void {
//   console.log(`안녕하세요 ${person.name}+입니다`);
// };
function hello1( person : Person1 ):void {
  console.log(`안녕하세요 ${person.name}+입니다`);
};

// const p1 :{name: string, age:number} ={
//   name : "hong",
//   age : 123
// };
const p1 : Person1 ={
  name : "hong",
  age : 123
};

hello1(p1);