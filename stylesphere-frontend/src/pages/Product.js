//
//
// const productSchema = new mongoose.Schema(
//     {
//         name: { type: String, required: true },
//         description: { type: String },
//         price: { type: Number, required: true },
//         category: { type: String, required: true },
//         subcategory: { type: String },
//         material: { type: String },
//         colors: [{ type: String }],
//         sizes: [{ type: String }],
//         image: { type: String },
//         isSoldOut: { type: Boolean, default: false },
//         tags: [{ type: String }],
//     },
//     { timestamps: true }
// );
//
// module.exports = mongoose.model("Product", productSchema);