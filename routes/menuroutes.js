const express = require('express');
const router = express.Router();
const Menu = require('./../models/menu');

router.post('/', async (req, res) => {
    try {
        var data = req.body;
        //assuming req.body contains valid person object
        const newMenu = new Menu(data);// automatically maps data to schema

        const response = await newMenu.save();
        console.log("menu saved to db successfully");
        res.status(200).json(response);
    } catch (error) {
        console.log("error in saving person to db", error);
        res.status(500).json({ error: "internal server error" })
    }


})



router.get('/', async (req, res) => {
    try {
        const data = await Menu.find();
        console.log("retrieved all menu from db");
        res.status(200).json(data);
    } catch (error) {
        console.log("error in retrieving MENU from db", error);
        res.status(500).json({ error: "internal server error" })
    }
})
router.get('/:taste', async (req, res) => {
    try {
        const taste = req.params.taste;
        if (taste == 'sweet' || taste == 'spicy' || taste == 'sour') {
            const response = await Menu.find({ taste: taste });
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
        const updatedMenuData = req.body;//new data to be updated
        const response = await Menu.findByIdAndUpdate(id, updatedMenuData, {
            new: true,//return updated document
            runValidators: true//validate before update in mongoose schema

        })
        if (!response) {
            return res.status(404).json({ error: 'menuitem not found' });
        }
        console.log("menu data updated");
        res.status(200).json(response);
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' });
    }
})
router.delete('/:id', async (req, res) => {
    try {
        const id = req.params.id;//extract id from url parameter        
        const response = await Menu.findByIdAndDelete(id);
        if (!response) {
            return res.status(404).json({ error: 'menu item not found' });
        }
        console.log("menu data deleted");
        res.status(200).json({ message: 'menu item deleted successfully' });
    } catch (err) {
        console.log(err);
        res.status(500).json({ error: 'internal server error' });
    }   
})
module.exports = router;          
//testing git      
