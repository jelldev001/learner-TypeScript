
export const ClassObject = () => {
    class Person {
        // สร้าง property  
        name: string;
        //สร้าง contructor
        constructor(name: string) {
            this.name = name
        }
        // สร้าง method
        greet(): string {
            return `Hello ,my name is ${this.name}`
        }
    }
    // สร้าง object จาก class 
    const Person1 = new Person("jelly cub handsome มากๆ")
    console.log(Person1.greet())

    class Car {
        private speed: number = 0;

        constructor(public brand: string) { }

        public accelerate(amount: number): void {
            this.speed += amount
            console.log(`${this.brand} speed : ${this.speed} km/h`)
        }
    }
    const myCar = new Car("Toyota")
    myCar.accelerate(100)
    // myCar.speed = 50  จะไม่สามารคเข้าถืง speed ได้เพระเป็น private


    // ---------------------------การสืบทอด class -------------------------//
    //class parent
    class Anamal {
        //create property
        protected name: string
        //create constructor
        constructor(name: string) {
            this.name = name
        }
        //create method
        markSound(): void {
            console.log("Som sound")
        }

    }
    // class ลูก Inheritance
    class Dog extends Anamal {
        //สร้าง property
        private age: number;
        //create constructor
        constructor(name: string, age: number) {
            super(name)
            this.age = age
        }
        //create method 
        markSound(): void {
            console.log("woof! woof!")
        }
        //
        getInfo(): string {
            return `Name : ${this.name},Age : ${this.age}`
        }
    }
    const dog = new Dog("popy", 3)
    dog.markSound()
    console.log(dog.getInfo())

    // typeScript จะไม่่สามารค multiple Inheritanc หรือ การสืบทอดclassหลายๆตัวด้วยกันไม่ได้ แต่สามารคใข้ Interface แทนได้โดยใช้ class chident implements interface หลายตัว
    // create interface name Canfly ที่มี method name fly ที่ไ่ม่ return ต่า
    interface CanFly {
        fly(): void
    }
    // create interface name Canswim ที่มี method name swim ที่ไม่ return ต่่า 
    interface CanSwim {
        swim(): void
    }
    // crate class bird impliment from Canfly 
    class Bird implements CanFly {
        fly(): void {
            console.log("Bird is can fly"
            )
        }
    }
    class fish implements CanSwim {
        swim(): void {
            console.log
                ("fish is can swim")
        }
    }
    class dug implements CanFly, CanSwim {
        fly(): void {
            console.log(
                "dug is can fly"
            )
        }
        swim(): void {
            console.log("dug is can swim")
        }
    }
    // วิธีการแสดงผล
 const bird  = new Bird ()
    bird.fly()
    const fisH  = new fish ()
    fisH.swim()
    const dugg = new dug()
    dugg.fly()
    dugg.swim()
}
