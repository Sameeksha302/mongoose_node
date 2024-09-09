const mongoose = require('mongoose'); // Corrected the require statement
const uri = "mongodb://127.0.0.1/shop";
mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true }); // Added options for connection

// Create a schema
const productSchema = new mongoose.Schema({
    name: String,
    company: String,
    price: Number,
    colors: [String],
    image: String,
    category: String,
    isFeatured: Boolean
});

// Create a model
const Product = mongoose.model('Product', productSchema); // Corrected model creation

const main = async () => {  // Removed TypeScript type annotations for plain JavaScript
    try {
        // Uncomment the following lines to find products with a specific price
        // const data = await Product.find({ price: { $eq: 3466 } });
        // console.log(data);
    } catch (error) {
        console.error(error);
    } finally {
        mongoose.connection.close(); // Close the connection after operations
    }
};

main();
