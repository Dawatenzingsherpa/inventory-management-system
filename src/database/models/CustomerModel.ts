import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table({
  tableName: "customers",
  modelName: "Customer",
  timestamps: true,
})
class Customer extends Model {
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
  declare customerName: string;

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

export default Customer;
