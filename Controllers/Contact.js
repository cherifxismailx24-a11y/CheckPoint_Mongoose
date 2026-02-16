const Contact = require('../Models/Contact')

exports.AddContact = async(req, res)=>{
    try {
        const existingContact = await Contact.find({email : req.body.email})
        //console.log(existingContact)
        if(existingContact.length != 0){
            return res.status(400).send({message : 'Contact already exists'})
        }
        if(req.body.age < 18){
            return res.status(400).send({message : 'Too Young'})
        }
        const contacttoAdd = new Contact(req.body)
        await contacttoAdd.save()
        res.status(200).send({message : 'Contact added', contacttoAdd})
    } catch (error) {
        res.status(500).send({message : "Could not add contact"})
    }
}

exports.GetAllContacts = async(req, res)=>{
    try {
        const contacts = await Contact.find()

        res.status(200).send({message : 'List of Contacts', contacts})
    } catch (error) {
        res.status(500).send({message : 'Could not get contacts'})
        
    }
}

exports.GetOneContact = async(req,res) => {
    try {
        const {id} = req.params 
        const found = await Contact.findById(id)
        res.status(200).send({message : 'Contact Found', found })
    } catch (error) {
        res.status(500).send({message : 'Could not get Contact'})
    }
}

exports.UpdateContact = async(req, res) => {
    try {
        const {id} = req.params
        await Contact.findByIdAndUpdate(id, {$set : req.body})
        res.status(200).send({message : 'Contact Updated'})
    } catch (error) {
        res.status(500).send({message : 'Could not update Contact'})
    }
}

exports.DeleteContact = async(req, res) => {
    try {
        const {id} = req.params
        await Contact.findByIdAndDelete(id)
        res.status(200).send({message : 'Contact Deleted'})
    } catch (error) {
        res.status(500).send({message : 'Could not delete Contact'})
    }
}