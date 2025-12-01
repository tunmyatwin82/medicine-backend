// ./config/database.js

const mongoose = require('mongoose');

// .env file ထဲမှာ သတ်မှတ်ထားတဲ့အတိုင်း MONGODB_URI ကို သုံးပါတယ်။
const mongoURI = process.env.MONGODB_URI; 

const connectDB = async () => {
  try {
    // URI မရှိရင် error ပေးဖို့ စစ်ဆေးခြင်း
    if (!mongoURI) {
      console.error("❌ MONGODB_URI is undefined. .env file ကို ပြန်စစ်ဆေးပါ။");
      process.exit(1);
    }
    
    // Mongoose ဖြင့် ချိတ်ဆက်ခြင်း
    const conn = await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      // Mongoose Version အသစ်တွေမှာ useCreateIndex နဲ့ useFindAndModify က မလိုတော့ပါဘူး။
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // ချိတ်ဆက်မှု အဆင်မပြေရင် error message ပြပြီး process ကို ပိတ်မယ်။
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    process.exit(1); 
  }
};

module.exports = connectDB;