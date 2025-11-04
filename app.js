require("dotenv").config();
const createError=require('http-errors');
const express=require('express');
const path=require('path');
const cookieParser=require('cookie-parser');
const logger=require('morgan');
const exphbs=require('express-handlebars');
const bodyParser=require('body-parser');
const {allowInsecurePrototypeAccess} = require('@handlebars/allow-prototype-access');
const handlebars = require('handlebars');
const mongoose=require("mongoose");
const moment=require("moment");

require('dotenv').config();

const app = express();
const bookRoute =require('./routes/book');
const indexRouter=require('./routes/index');
const usersRouter=require('./routes/users');
const userRoute=require('./routes/user.route');
mongoose.connect(process.env.MONGO_CONNECTION_STRING, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log("Mongoose connected");
  app.listen(process.env.PORT || 8000, () => {
    console.log("Server is running on port " + (process.env.PORT||8000));
  });
})
.catch((err) => {
  console.error("MongoDB connection error:",err);
});

app.engine('hbs', exphbs.engine({
  defaultLayout: 'layout',
  extname: '.hbs',
  layoutsDir: path.join(__dirname,'views/layouts'),
  partialsDir: path.join(__dirname,'views/partials'),
    handlebars: allowInsecurePrototypeAccess(handlebars),
    helpers: {
    formatDate: (date) => moment(date).format("DD-MM-YYYY")
    }


}));
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use('/', indexRouter);



app.use('/users', usersRouter);
app.use("/book",bookRoute);
app.use("/user",userRoute);
app.use(function (req, res, next) {
  next(createError(404));
});
app.use(function (err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  res.status(err.status || 500);
  res.render('error');
});


module.exports=app;









