const express = require('express');
const cors = require('cors');
const app = express();


app.use(cors());
app.use(express.json());

const groupRoutes = require('./groups'); 
app.use('/groups', groupRoutes); 

const moduleRoutes = require('./modules');
app.use('/modules', moduleRoutes);

const roleRoutes = require('./roles');
app.use('/roles', roleRoutes);

const userRoutes = require('./users');
app.use('/users', userRoutes);

const loginRoutes = require('./login');
app.use('/login', loginRoutes);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
