import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table({
  tableName: "suppliers",
  modelName: "Supplier",
  timestamps: true,
})
class Supplier extends Model {
  @Column({
    primaryKey: true,
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
  })
  declare id: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  declare supplierName: string;

  @Column({
    type: DataType.STRING,
  })
  declare email: string;

  @Column({
    type: DataType.STRING,
  })
  declare phoneNumber: string;

  @Column({
    type: DataType.TEXT,
  })
  declare address: string;
}

export default Supplier;
