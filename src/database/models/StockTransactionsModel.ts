import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table({
  tableName: "stockTransactions",
  modelName: "stockTransaction",
  timestamps: true,
})
class StockTransaction extends Model {
  @Column({
    primaryKey: true,
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
  })
  declare id: string;

  @Column({
    type: DataType.TEXT,
    allowNull: false,
  })
  declare type: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare quantity: Number;
}

export default StockTransaction;
