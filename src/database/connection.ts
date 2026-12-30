import { Sequelize } from "sequelize-typescript";
import dotenv from "dotenv";
import Product from "./models/ProductModel";
import Category from "./models/CategoryModel";
import StockTransaction from "./models/StockTransactionsModel";
import Supplier from "./models/SupplierModel";
import Customer from "./models/CustomerModel";
import Sales from "./models/SalesModel";
import SaleItem from "./models/SaleItemsModel";

dotenv.config();

const sequelize = new Sequelize(process.env.DB_URL!, {
  dialect: "postgres",
  models: [__dirname + "/models"],
  dialectOptions: {
    ssl: {
      require: true,
      rejectUnauthorized: false,
    },
  },
  logging: false,
});

export async function connectDatabase() {
  try {
    await sequelize.authenticate();
    console.log("PostgreSQL connected successfully!");

    //relation

    Category.hasMany(Product, { foreignKey: "categoryId" });
    Product.belongsTo(Category, { foreignKey: "categoryId" });

    Product.hasMany(StockTransaction, { foreignKey: "productId" });
    StockTransaction.belongsTo(Product, { foreignKey: "productId" });

    Supplier.hasMany(StockTransaction, { foreignKey: "supplierId" });
    StockTransaction.belongsTo(Supplier, { foreignKey: "supplierId" });

    Customer.hasMany(Sales, { foreignKey: "customerId" });
    Sales.belongsTo(Customer, { foreignKey: "customerId" });

    Sales.hasMany(SaleItem, { foreignKey: "saleId" });
    SaleItem.belongsTo(Sales, { foreignKey: "saleId" });

    Product.hasMany(SaleItem, { foreignKey: "productId" });
    SaleItem.belongsTo(Product, { foreignKey: "productId" });

    await sequelize.sync({ alter: true });
    console.log("sync success");
  } catch (error) {
    console.error("Database connection failed:", error);
  }
}

export default sequelize;
