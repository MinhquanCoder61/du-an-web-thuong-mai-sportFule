const mongoose = require('mongoose');

const subCatSchema = mongoose.Schema({
    category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    subCat: { type: String, required: true },
});

// Xuất model đúng cách
const subCategory = mongoose.model('subCat', subCatSchema);

module.exports = { subCategory }; // Xuất ra đối tượng model
