const Interview= require("../modules/Interview ")
const Application= require("../models/application")

const showNewForm = async(req,res)=>{
    const application = await Application.findOne({
        _id:req.params.id,
        owner:req.session._id
    })

    if(!application){
        return res.status(404).send("Application not found")
    }
    res.render("interviews/new.ejs")
} 

module.exports = {
    showNewForm
}
