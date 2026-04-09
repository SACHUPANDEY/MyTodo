const express = require("express");
const path = require('path');
const AuthRouter = require('./Routes/AuthRouter')
const app = express();
require('dotenv').config({ path: path.join(__dirname, '.env') });
require('./Models/db');
const cors = require('cors');

// ✅ Modern body parser (built-in in Express)
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use(cors())

app.use('/auth', AuthRouter);


const PORT=process.env.PORT||8080
app.get("/contact-us",(req,res)=>{
  console.log("this is my port")
  res.send('pong')
})

app.listen(PORT,()=>{
  console.log(`system is runing on the port ${PORT}`)
})

/*
jse mne data bheja frontend se name,email,password ye json form mai jayega fir http mai conver hoga fir wps json mai ayega ? 

Haan tum almost sahi soch rahe ho 👍 bas flow thoda clear kar deta hu step-by-step:

🔹 Actual Flow (Frontend → Backend)
✅ Step 1: Frontend se data bhejna
fetch('/data', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: "Sachin",
    email: "abc@gmail.com",
    password: "1234"
  })
});

👉 Yaha:

Data JavaScript object tha
Usko JSON.stringify() karke JSON string banaya gaya
🔹 Step 2: Network (HTTP Request)

👉 Jab ye server tak jata hai:

Data raw text format me hota hai (string)
HTTP request ke body me hota hai
Example:
{"name":"Sachin","email":"abc@gmail.com","password":"1234"}

👉 Important:

Ye abhi string hai, JS object nahi ❌
🔹 Step 3: Backend pe receive (Express.js)

Agar tum ye use nahi karte:

app.use(express.json());

👉 Toh:

req.body // ❌ undefined ya raw data
🔹 Step 4: Body Parser ka kaam
app.use(express.json());

👉 Ye kya karta hai?

Raw JSON string ko read karta hai
Usko JavaScript object me convert karta hai
🔹 Step 5: Final Output
app.post('/data', (req, res) => {
  console.log(req.body);
});

👉 Output:

{
  name: "Sachin",
  email: "abc@gmail.com",
  password: "1234"
}
🔥 Tumhara question ka exact answer:

"json → http → wapas json?"

👉 Correct flow:

JS Object (frontend)
   ↓ JSON.stringify()
JSON String
   ↓ HTTP request (raw data)
Server receive
   ↓ express.json()
Back to JS Object ✅
🔹 Short me yaad rakhna (Interview 💡)

👉 “Client sends JSON as string over HTTP, and Express parses it back into a JavaScript object using express.json().”

Agar chaho toh mai ek diagram + real React → Node → DB flow bhi bana deta hu jo tumhare AI + MERN project me directly use hoga 🚀

json object kse dikhta hai or json string kse dikhta hai 

Ye bahut important basic hai 🔥 (interview me bhi pakka puchte hain)

🔹 1. JSON Object (JavaScript Object)

👉 Ye normal JS object hota hai (jo tum code me likhte ho):

const user = {
  name: "Sachin",
  email: "abc@gmail.com",
  password: "1234"
};
🔑 Features:
Keys bina quotes bhi ho sakti hain
Direct JavaScript me use hota hai
Type = object
🔹 2. JSON String

👉 Ye wahi data hai but string format me (network me aise hi jata hai):

"{\"name\":\"Sachin\",\"email\":\"abc@gmail.com\",\"password\":\"1234\"}"

Ya readable form me:

{"name":"Sachin","email":"abc@gmail.com","password":"1234"}
🔑 Features:
Pure text hota hai
Keys hamesha double quotes me hoti hain
Type = string
🔥 Difference samajh lo ek line me
JSON Object	JSON String
{ name: "Sachin" }	'{"name":"Sachin"}'
JS use karta hai	Network me use hota hai
Object type	String type
🔹 Convert kaise hota hai?
Object ➝ String
JSON.stringify(user);
String ➝ Object
JSON.parse(data);
🔥 Real flow (tumhare project ke hisab se)
Frontend:
Object → JSON.stringify() → String

Backend:
String → express.json() → Object
🔹 Ek chhota test (samajh check)

👉 Batao ye kya hai?

let data = '{"name":"Sachin"}';

👉 Answer: JSON string ✅

*/