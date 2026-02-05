// function greet(firstname: string){
//     console.log( "hello " +  firstname);
// }

// greet("rohit");

// function sum(a: number,b: number){
//     console.log(a+b);
// }

// sum(2,3);

// function isLegal(age :number): boolean  {
//     if(age >= 18){
//         return true;
//     }
//     else{
//         return false;
//     }
// }

// console.log(isLegal(2));

// function delayCall(fn: () => void ) {

//     setInterval(fn,1000);
// }

// delayCall(function(){
//     console.log("hello");
// })


// type UserType = {
//     name: string,
//     age: number 
// }

// interface UserType {
//     name: string,
//     age: number 
// }

// function greet(user: UserType ){
//     console.log(user.name);
// }

// greet({
//     name:"rohit",
//     age: 21
// })

// interface Address{
//     city?: string;
//     country?: string;
//     pincode?: number;
// }

// interface User {
//     name: string;
//     age: number;
//     address: Address;
// }

// interface Office{
//     address: Address;
// }

// let user: User = {
//     name : 'rohit',
//     age: 21,
//     address : {
//         city:"jaipur",
//         country:"india",
//         pincode: 121122
//     }
// }

// let user2: User = {
//     name: "user2",
//     age: 16
// }

// function isLegel(user : User) : boolean {
//     return user.age>=18 ;
// }

// let answer = isLegel(user);

// console.log(answer);


// interface People{
//     name: string;
//     age: number;

//     // greet: ()=> string;
//     // greet2(): string;
// }

// class Manager implements People{
//     name: string;
//     age: number;

//     constructor(name: string , age: number){
//         this.name = name;
//         this.age = age;
//     }
    
// }

// let user = new Manager("john", 30);

// console.log(user.age);


// interface User{
//     name: string;
//     age: number;
// }

// function filterUsers(users: User[]){
//     let ans = []
//     for(let i=0;i<users.length;i++){
//         if(users[i].age > 18){
//             ans.push(users[i])
//         }
//     }
//     return ans;
// }

// const filteredUsers = filterUsers([{
//     name:"rohit",
//     age: 20
// }])

// console.log(filteredUsers);

// interface User{
//     name: string;
//     age: number;
// }

// function sumOfAge(user1: User,user2: User){
//     console.log(user1.age + user2.age);
// }

// sumOfAge({
//     name:"rohit",
//     age: 20
// },{
//     name:"rahul",
//     age: 30
// // })

// interface User{
//     id: string;
//     name: string;
//     age: number;
//     email: string;
//     password: string;
// }

// type UpdateProps = Pick<User, 'name' | 'age' | 'email'> 

// function updateUser(updatedProps: UpdateProps){

// }

// interface User{
//     id: string;
//     name: string;
//     age: number;
//     email: string;
//     password: string;
// }

// type UpdateProps = Pick<User, 'name' | 'age' | 'email'>;

// type UpdatePropsOptional = Partial<UpdateProps>

// function updateUser(updatedProps: UpdatePropsOptional){

// }

// type User = {
//     readonly name: string;
//     readonly age: number;
// }

// const user: User = {
//     name: "rohit",
//     age: 20
// }

// user.age = 0

// type User = {
//     name: string;
//     age: number;
// }

// const user: Readonly<User>= {
//     name: "rohit",
//     age: 20
// }

// user.age = 0

// type User = Record<string,{age: number,name: string,email: string}>;

// const users: User = {
//     "id1": {age: 21,name:"rohit",email:"emkam"},
//     "id2": {age: 20,name:"roh",email:"emkamzc"}

// }

// type User = {
//     name: string;
//     age: number;
// }

// const users = new Map<string,User>();

// users.set("id1",{name:'rohit',age:21});
// users.set("id2",{name:'rkv',age:2});

// const user = users.get("id2");
// users.delete("id1");

