const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken') //jaha per resquest jaye wahi per response aye
const dotenv = require('dotenv')
const userModel = require('../models/User');
const newsModel = require('../models/News');
const categoryModel = require('../models/Category');
const { response } = require('express');


dotenv.config()

const loginPage = async (req, res) => {
  res.render('admin/login', { layout: false })
}

const adminLogin = async (req, res) => {
  let {username, password} = req.body
   //user snds data for login
   try{
    let users = await userModel.findOne({username})
     //username ko unique kiya werna email ko kertay hn
     if(!users)
     {
      res.status(401).send("invalid username or password")
     }
     let isMatch = await bcrypt.compare(password, users.password) 
     //compare password from database
     if(!isMatch)
     {
       res.status(401).send("invalid username or password")
     }
     let jwtData = {
      id: users._id, 
      fullname: users.fullname,
      role: users.role
     }        //function //IDENTITY , backend per name likh la words la ker token generate ker da ga
     let token = jwt.sign(jwtData, process.env.JWT_SECRET, {expiresIn:'1h'} ) //token generte
     console.log(token)
     res.cookie('token',token,{httpOnly:true, maxAge: 60*60*1000}) 
     res.redirect('/admin/dashboard') 
   }
   catch(err) {
    console.log(err)
     res.status(500).send("internal server error")
   }   //find user in database
  
}
const updateUserPage = async (req, res) => {
  // let id = req.params.id;
  // let users = userModel.findById(id);
  // res.render('admin/users/update', {users})
  let id = req.params.id;
  try{
    let users = await userModel.findById(id);
    if(!users)
      {
      res.status(404).send("user not found")
    }
    else{
      res.render('admin/users/update', {users})
    }
  }
  catch{
    console.log(error)
    res.status(500).send("server error")
  }
}
const addUserPage = async (req, res) => {
  res.render('admin/users/create')

}

const settings = async (req, res) => {
  res.render('admin/settings/settings');
};



const saveSettings = async (req, res) => {
  try {
    console.log(req.body); // dekhne ke liye kya aa raha hai

    const { siteName, fullname, password } = req.body;

    
    // later database me save kar sakte ho

    res.send(`
      Settings Saved Successfully <br><br>
      Site Name: ${siteName} <br>
      Full Name: ${fullname} <br>
      Password: ${password}
    `);

  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};




const allUser = async (req, res) => {
  let u = await userModel.find()
  
  res.render('admin/users', {u})
}

const updateUser = async (req, res) => {


}

const User = require('../models/User');

const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.redirect('/admin/users');
  } catch (error) {
    console.log(error);
    res.status(500).send("Server Error");
  }
};

const logout = async (req, res) => {

}

const addUser = async (req, res) => {
await userModel.create(req.body)
  res.redirect('/admin/users')
}

const dashboard = async (req, res) => {
  res.render('admin/dashboard')
}

module.exports = {
  loginPage,
  adminLogin,
  logout,
  allUser,
  addUserPage,
  addUser,
  updateUserPage,
  updateUser,
  deleteUser,
  dashboard,
  settings,
  saveSettings
}