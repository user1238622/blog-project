const express = require('express');
const app = express();
const mongoose = require('mongoose');
const path = require('path');
const expressLayouts = require('express-ejs-layouts');
const cookieParser = require('cookie-parser');
const flash = require('connect-flash');
require('dotenv').config();

/* =======================
   DATABASE CONNECTION
======================= */
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("MongoDB connected successfully"))
.catch((err) => console.log("MongoDB connection error:", err));

/* =======================
   MIDDLEWARES
======================= */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static("public"));

app.use(cookieParser());
app.use(flash());

/* =======================
   EJS LAYOUTS
======================= */
app.use(expressLayouts);
app.set('layout', 'layout');
app.set('view engine', 'ejs');

/* =======================
   ADMIN LAYOUT MIDDLEWARE
======================= */
app.use('/admin', (req, res, next) => {
  res.locals.layout = 'admin/layout';
  next();
});

/* =======================
   ROUTES
======================= */
app.use('/', require('./routes/frontend'));
app.use('/admin', require('./routes/admin'));

/* =======================
   SERVER
======================= */
const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});