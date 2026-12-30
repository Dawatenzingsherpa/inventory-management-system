import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table({
  tableName: "saleItems",
  modelName: "SaleItem",
  timestamps: true,
})
class SaleItem extends Model {
  @Column({
    primaryKey: true,
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
  })
  declare id: string;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare quantity: Number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare unitPrice: Number;

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
  })
  declare subTotal: string;
}

export default SaleItem;
