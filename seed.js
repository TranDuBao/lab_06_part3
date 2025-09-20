const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const Supplier = require('./models/Supplier'); // điều chỉnh đường dẫn nếu cần
const Product = require('./models/Product');
const User = require('./models/User');

mongoose.connect('mongodb://localhost:27017/shop_db', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error(err));

async function seed() {
  try {
    await Supplier.deleteMany({});
    await Product.deleteMany({});
    await User.deleteMany({});

    const suppliers = await Supplier.insertMany([
      { name: 'Công ty Sữa Việt', address: 'Hà Nội', phone: '0123456789' },
      { name: 'Thực phẩm Organic', address: 'TP.HCM', phone: '0987654321' },
      { name: 'Cửa hàng Thực phẩm Xanh', address: 'Đà Nẵng', phone: '0911222333' }
    ]);

    await Product.insertMany([
      { name: 'Sữa tươi Vinamilk', price: 20000, quantity: 100, supplier: suppliers[0]._id },
      { name: 'Sữa bột Organic', price: 150000, quantity: 50, supplier: suppliers[1]._id },
      { name: 'Sữa chua trái cây', price: 12000, quantity: 200, supplier: suppliers[2]._id }
    ]);

    const adminPassword = await bcrypt.hash('admin123', 10);
    const userPassword = await bcrypt.hash('user123', 10);

    await User.insertMany([
      { username: 'admin', password: adminPassword, email: 'admin@example.com', phone: '0123000000' },
      { username: 'user1', password: userPassword, email: 'user1@example.com', phone: '0123000111' }
    ]);

    console.log('Seed dữ liệu hoàn tất!');
    mongoose.connection.close();
  } catch (err) {
    console.error(err);
  }
}

seed();
