import "#db";
import { Command } from "commander";
import { Product } from "#models";
import type { ProductType } from "#types";

const program = new Command();
program
  .name("ecommerce-cli")
  .description("Simple product CRUD CLI")
  .version("1.0.0");

// ADD
program
  .command("add")
  .description("Add a new product")
  .argument("<name>", "Product name")
  .argument("<stock>", "Stock quantity")
  .argument("<price>", "Product price")
  .argument("<tags>", "Comma-separated tags")
  .action(async (name, stockStr, priceStr, tagsStr) => {
    try {
      const stock = +stockStr; //+ Converts strings to numbers
      const price = +priceStr; //+ Converts strings to numbers
      const tags = tagsStr.split(","); //Eg: "clothing, unisex" => ["clothing", "unisex"]

      const newProduct = await Product.create<ProductType>({
        name,
        stock,
        price,
        tags,
      });

      console.log("product is saved successfully", newProduct);
    } catch (error) {
      console.log("saving error", error);
    }
  });

// LIST ALL
program
  .command("list")
  .description("List all products")
  .action(async () => {
    try {
      const allProducts = await Product.find();
      console.log("List of saved Products", allProducts);
    } catch (error) {
      console.log("showing error", error);
    }
  });

// GET BY ID
program
  .command("get")
  .description("Get product by ID")
  .argument("<id>", "Product ID")
  .action(async (id) => {
    try {
      const product = await Product.findById(id);
      console.log("product", product);
    } catch (error) {
      console.log("showing error", error);
    }
  });

// SEARCH BY TAG
program
  .command("search")
  .description("Search products by tag")
  .argument("<tag>", "Tag to search by")
  .action(async (tag) => {
    try {
      const product = await Product.find<Partial<ProductType>>({ tags: tag });
      console.log("List of Products", product);
    } catch (error) {
      console.log("showing error", error);
    }
  });

// UPDATE
program
  .command("update")
  .description("Update a product by ID")
  .argument("<id>", "Product ID")
  .argument("<name>", "New name")
  .argument("<price>", "New price")
  .argument("<stock>", "New stock")
  .argument("<tags>", "Comma-separated tags")
  .action(async (id, name, stockStr, priceStr, tagsStr) => {
    try {
      const stock = +stockStr; //+ Converts strings to numbers
      const price = +priceStr; //+ Converts strings to numbers
      const tags = tagsStr.split(","); //Eg: "clothing, unisex" => ["clothing", "unisex"]

      const updateProduct = await Product.findByIdAndUpdate(id, {
        name,
        stock,
        price,
        tags,
      });

      console.log("product is updated successfully", updateProduct);
    } catch (error) {
      console.log("saving error", error);
    }
  });

// DELETE
program
  .command("delete")
  .description("Delete a product by ID")
  .argument("<id>", "Product ID")
  .action(async (id) => {
    try {
      const product = await Product.findByIdAndDelete(id);
      console.log("product is deleted successfully", product);
    } catch (error) {
      console.log("showing error", error);
    }
  });

program.hook("postAction", () => process.exit(0));
program.parse();
