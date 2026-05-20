import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { ApiProperty } from '@nestjs/swagger';
import { Document, Schema as MongooseSchema } from 'mongoose';

@Schema({
  timestamps: true,
})
export class Pelanggan extends Document {
  @ApiProperty({ required: true, example: 'John Mouse' })
  @Prop({ required: true })
  namaLengkap: string;

  @ApiProperty({ required: true })
  @Prop({ required: true, lowercase: true, trim: true })
  email: string;

  @ApiProperty({ required: true })
  @Prop({ required: true, trim: true })
  noHp: string;

  @ApiProperty({ required: true })
  @Prop({ required: true, lowercase: true})
  keterangan: string;

  @ApiProperty()
  @Prop({ type: MongooseSchema.Types.Boolean, default: true })
  isActivated: boolean;

  @Prop()
  password: string;
}

export const pelangganSchema = SchemaFactory.createForClass(Pelanggan);
pelangganSchema.index(
  { email: 1 },
  { unique: true, partialFilterExpression: { isAccepted: false } },
);