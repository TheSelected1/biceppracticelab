const express=require('express');
const cors=require('cors');

const pool=require('./db');

const app=express();

app.use(cors());

app.get('/api/health',async (req,res) => {

try {

const result=await pool.query('SELECT NOW()');

res.json({
      status:'healthy',
      database:'connected',
      timestamp:result.rows[0]
    });

  }catch (error) {

res.status(500).json({
      status:'unhealthy',
      error:error.message
    });

  }

});

app.get('/api/users',async (req,res) => {

try {

const result=awaitpool.query(
'SELECT * FROM users'
    );

res.json(result.rows);

  }catch (error) {

res.status(500).json({
      error:error.message
    });

  }

});

app.listen(3000, () => {
console.log('Backend running on port 3000');
});