require("dotenv").config()
require("./database")

const Person = require('./model/person')

// -------------------create and save a person ------------------------------

const person = new Person({
    name: "Ali",
    age: 30,
    favoriteFood: ["attieke", "placali", "foutou"]
})
person.save().then((data)=>{
    console.log("person created: ", data)
})
.catch((error)=>{
    console.log("erreur:", error)
})

// -------------------create many people ------------------------------

const creatManyPeople = async (arrayofpeople)=>{
    try {
        const people = await Person.create(arrayofpeople)
        console.log("persons created : ",people)
    } catch (error) {
        console.error("erreur du traitement: ", error)
    } finally {
        console.log("traitement terminer")
    }
}

const arrayOfPersons = [
     {name: "Armel",age: 40,favoriteFood: ["aubergine", "foufou", "alloco"]},
     {name: "Phillip",age: 32,favoriteFood: ["arachide", "graine", "claclo"]},
     {name: "Jean",age: 30,favoriteFood: ["gouagouassou", "poulet", "pizza"]},
]

creatManyPeople(arrayOfPersons)


//  -------------------find people by name ------------------------------

const findPersonByName = async (name)=>{
    try {
        const User = await Person.find({name})
        console.log(User)
    } catch (error) {
        console.error(error)
    }
}

findPersonByName("Armel")

// -------------------find person by favorite food ------------------------------

const findPersonById = async (id)=>{
    try {
        const User = await Person.findById(id)
        console.log(User)
    } catch (error) {
        console.error(error)
    }
}
findPersonById("695cedba09aba3076f0d3cae")

// -------------------find, edit, then save ------------------------------
const findEditSave = async (id)=>{
    try {
        const person = await Person.findById(id)
        if(!person){
            console.error("no exist")
            return ;
        }
        person.favoriteFood.push("hamburger")
        const updatePerson = await person.save()
        console.log(updatePerson)
    } catch (error) {
        console.error(error)
    }
}
findEditSave("695cedba09aba3076f0d3cae")

// -------------------find and update ------------------------------

const findOneUpdate = async (name)=>{
    try {
        const person = await Person.findOneAndUpdate({name},{age:21},{returnDocument:"after"})
        console.log(person)
    } catch (error) {
        console.error(error)
    }
}
findOneUpdate("Armel") 

// -------------------remove a person ------------------------------
const findOneRemove = async (name)=>{
    try {
        const person = await Person.findOneAndDelete({name})
        console.log(person)
    } catch (error) {
        console.error(error)
    }
}
findOneRemove("Armel")

// -------------------remove many people ------------------------------

const queryChain = async () => {
  try {
    const data = await Person.find({ favoriteFoods: 'salad' })
      .sort('name')
      .limit(2)
      .select('-age')
      .exec();
    
    console.log('Query result:', data);
  } catch (err) {
    console.error('Error occurred:', err);
  }
};