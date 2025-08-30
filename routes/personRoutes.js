const express = require('express');
const router = express.Router();
const Person = require('./../models/person');

router.post('/', async (req, res) => {
    try {
        var data = req.body;
        //assuming req.body contains valid person object
        const newPerson = new Person(data);// automatically maps data to schema
        // newPerson.name=data.name;
        // newPerson.age=data.age;
        // newPerson.work=data.work;   
        // newPerson.mobile=data.mobile;
        // newPerson.email=data.email;
        // newPerson.address=data.address;
        // newPerson.salary=data.salary;
        const response = await newPerson.save();
        console.log("person saved to db successfully");
        res.status(200).json(response);
    } catch (error) {
        console.log("error in saving person to db", error);
        res.status(500).json({ error: "internal server error" })



    }


    // save new person to db
    //-------------------error first callback style-------------------
    //     newPerson.save((error,savedperson)=>{
    //         if(error){
    //             console.log("error in saving person to db",error);
    //             res.status(500).json({error:"internal server error"})
    //         }else{
    //             console.log("person saved to db successfully",person);
    //             res.status(200).json(savedperson);
    //         }
    // })

});
router.get('/', async (req, res) => {
    try {
        const data = await Person.find();
        console.log("retrieved all persons from db");
        res.status(200).json(data);
    } catch (error) {
        console.log("error in retrieving persons from db", error);
        res.status(500).json({ error: "internal server error" })
    }
})
router.get('/:workType', async (req, res) => {
    try {
        const workType = req.params.workType;

        //In this case, req.params.work is used to access route parameters from the URL in an HTTP request.

        // Explanation:

        // req.params: This is an object that contains all the route parameters that are part of the URL in an Express route handler. These parameters are specified in the route URL using a colon (:) syntax.

        // work: In your example, work is a parameter that would be part of the URL, and you can access its value through req.params.work.

        //-----------------------------------------------------------------
        if (workType == 'chef' || workType == 'manager' || workType == 'waiter') {
            const response = await Person.find({ work: workType });
            console.log("response fetched");
            res.status(200).json(response);

        } else {
            res.status(404).json({ error: 'invalid work type' });
        }
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' });
    }

})
router.put('/:id', async (req, res) => {
    try {
        const id = req.params.id;//extract id from url parameter
        const updatedPersonData = req.body;//new data to be updated
        const response = await Person.findByIdAndUpdate(id, updatedPersonData, {
            new: true,//return updated document
            runValidators: true//validate before update in mongoose schema

        })
        if (!response) {
            return res.status(404).json({ error: 'person not found' });
        }
        console.log("person data updated");
        res.status(200).json(response);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' });
    }
})
router.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id;//extract id from url parameter        
        const response = await Person.findByIdAndDelete(id);
        if (!response) {
            return res.status(404).json({ error: 'person not found' });
        }
        console.log("person data deleted");
        res.status(200).json({ message: 'person deleted successfully' });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' });
    }   
})

module.exports = router;
