const mongoose = require('mongoose');

mongoose.connect(process.env.Mongo_Conn)
.then(() => {
  console.log("MongoDB Connected ✅");
})
.catch((err) => {
  console.log("DB Error ❌", err);
});