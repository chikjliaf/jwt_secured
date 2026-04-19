const express = require('express');
const app = express();

app.use(express.json());

app.use('/auth', require('./routes/authRoute'));
app.use('/users', require('./routes/userRoute'));
app.use('/barang', require('./routes/barangRoute'));
app.use('/transaksi', require('./routes/transaksiRoute'));

app.listen(3000, () => {
  console.log('Server berjalan di http://localhost:3000');
});