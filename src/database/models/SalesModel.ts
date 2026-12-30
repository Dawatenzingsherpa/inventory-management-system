import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table({
  tableName: "sales",
  modelName: "Sales",
  timestamps: true,
})
class Sales extends Model {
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
  declare totalAmount: Number;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare saleDate: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare paymentStatus: string;
}

export default Sales;
