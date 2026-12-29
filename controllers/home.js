const showHome= (req,res)=>{
    res.render('home.ejs',{
        user: req.session.user,
        pageTitle: "HireFlow",
    }
)
}

module.exports={
    showHome
}