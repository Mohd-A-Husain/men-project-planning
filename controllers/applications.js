const Application = require("../models/application")

 
const showNewForm = (req, res) => {
    res.render('applications/new.ejs')
}

 
const create = async (req, res) => {

    const createdApplication = await Application.create({
        companyName: req.body.companyName,
        jobTitle: req.body.jobTitle,
        status: req.body.status,
        owner: req.session.user._id
    })

    console.log(createdApplication)

    res.redirect('/applications')
}

const index= async(req,res)=>{
    const applications= await Application.find({
        owner: req.session.user._id
    })
    res.render('applications/index.ejs',{
        applications:applications
    })
}

const show = async (req, res) => {

    const application = await Application.findOne({
        _id: req.params.id,
        owner: req.session.user._id
    })

    if (!application) {
        return res.status(404).send('Application not found')
    }

    res.render('applications/show.ejs', {
        application: application
    })
}

const edit = async (req,res)=>{
    const application = await Application.findOne({
        _id:req.params.id,
        owner: req.session.user._id
    })

    if(!application){
    return res.status(404).send("Application not found")
    }

    res.render("applications/edit.ejs",{
        application:application
    })


}

const update= async(req,res)=>{

    const application=await Application.findOneAndUpdate(
        {
            _id: req.params.id,
            owner: req.session.user._id
        },
        {
            companyName:req.body.companyName,
            jobTitle:req.body.jobTitle,
            status:req.body.status
        },
        {
            new:true,
            runValidators:true
        }
    )
    if(!application){
        return res.status(404).send("Application is not found")
    }
        res.redirect(`/applications/${application._id}`)
}

const deleteApp = async(req,res) =>{
    const application = await Application.findOneAndDelete(
        {
             _id: req.params.id,
             owner: req.session.user._id
        } 
    )
    if(!application){
       res.status(404).send("Application is not found ")     
    }
    res.redirect("/applications")
}

 
module.exports = {
    showNewForm,
    create,
    index,
    show,
    edit,
    update,
    deleteApp
}