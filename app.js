require("dotenv").config();

const path = require('path');
const express = require('express');
const mongoose = require('mongoose');
const cookieParser = require('cookie-parser');
const  { checkForAuthenticationCookie } = require('./middlewares/authentication')
const Blog = require("./models/blog")

const  userRoute = require('./routes/user')
const  blogRoute = require('./routes/blog')

const app = express();
const PORT =   process.env.PORT || 3002;

app.set("view engine" , "ejs");
app.set("views" , path.resolve("./views"));

app.use(express.urlencoded({ extended : false }));
app.use(cookieParser());
app.use(checkForAuthenticationCookie("token"));
app.use(express.static(path.resolve("./public")))


app.use('/user', userRoute);
app.use('/blog', blogRoute);


app.get("/", async (req, res) => {
    const allBlogs = await Blog.find({})
    res.render("home", {
        user : req.user,
        blogs : allBlogs,
    });
})


mongoose.connect(process.env.MONGO_URL).then((e)=> console.log("MongoDB Connected"))



app.listen(PORT, ()=> console.log(`server started at PORT : ${PORT}`));
