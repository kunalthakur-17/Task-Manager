import expess from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();
const app = expess();
const port = process.env.ProjectPort || 3000;


//  Middleware to handle cors issues
app.use(cors({
    origin:process.env.FRONT_END_URL || 'http://localhost:5173',
    methods:['GET','POST','PUT','DELETE'],
    allowedHeaders:['Content-Type','Authorization']
}))
// Middleware to parse JSON object in request bodies
app.use(expess.json());


app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.listen(port, () =>{
    console.log(`Server is running on port ${port}`);
})
