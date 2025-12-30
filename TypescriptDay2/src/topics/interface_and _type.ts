// interface and type in TypeScript
export  const InterfaceAndType = ()=> {
// การประกาศ interface}
interface User {
    name: string;
    age: number;
}
//merge interface 
interface User { 
    gender : string
}

// สร้างออบเจ็กต์ที่ใช้ interface User

const users: User[] = [
  {
    name: "Alice",
    age: 20,
    gender: "male"
  },
  {
    name: "Bob",
    age: 25,
    gender: "male"
  },
  {
    name: "Charlie",
    age: 30,
    gender: "female"
  }
];
//ทำการสือทอด interface
interface Admin extends User {
    isAdmin : boolean;

}
//สร้างออบเจ็กต์ที่ใช้ interface Admin
const admin:Admin = {
  name : "Bob",
  age : 30,
  gender : "female",
  isAdmin : true
};
console.log(`Admin Name: ${admin.name}, Age: ${admin.age}, Is Admin: ${admin.isAdmin} , Gender : ${admin.gender}`);
console.log(`User Name: ${users[1].name}, Age: ${users[1].age},Gender :  ${users[1].gender} `);


 // การประกาศ type 
 //merge type ไม่ได้
 type person = { 
    name : string;
    age : number
 }
 // union type
 type Role = person & { isAdmin : boolean} 
 //สร้างออบเจ็กต์ที่ใช้ type Role
 const Person : Role = {
    name : "Alice",
    age : 28,
    isAdmin : false
 }
 console.log(`Person Name: ${Person.name}, Age: ${Person.age}, Is Admin: ${Person.isAdmin}`);

 // การใช้ interface and type ด้วยกัน
 //type ชื่่อชนิดเดียวกันกับ interface ไม่ได้
  interface Address  {
    city : string;
    country : string;
  }
  type useR = {
    id : number;
    name : string
  }& Address
  // สร้างออบเจ็กต์ที่ใช้ interface Address and type useR
  const UsEr : useR ={ 
    id : 1 ,
    name: "jonh",
    city: "phuket",
    country : "thailand"

  }
    console.log(`User ID: ${UsEr.id}, Name: ${UsEr.name}, City: ${UsEr.city}, Country: ${UsEr.country}`);
 }


