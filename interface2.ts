interface Person2 {
  name : string;
  age? : number; //? 기호를 통해 age는 있을 수도 없을 수도 있는 것을 의미
};

function hello2(person : Person2) : void{
  console.log(`안녕하세요 ${person.name} 입니다`);
};

hello2({name:'hong', age : 39});

hello2({name:'anna'});