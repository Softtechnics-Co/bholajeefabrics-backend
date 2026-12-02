import mongoose, { Schema, Document } from "mongoose";

// Singleton: admin checkout ke payment options aur delivery policy yahan se control karta hai.
export interface IPaymentSettings extends Document {
  codEnabled:    boolean;
  bankEnabled:   boolean;
  bankName:      string;
  accountTitle:  string;
  accountNumber: string;
  iban:          string;
  instructions:  string;
  freeDelivery:  boolean;
}

const PaymentSettingsSchema = new Schema<IPaymentSettings>(
  {
    codEnabled:    { type: Boolean, default: true },
    bankEnabled:   { type: Boolean, default: true },
    bankName:      { type: String,  default: "" },
    accountTitle:  { type: String,  default: "" },
    accountNumber: { type: String,  default: "" },
    iban:          { type: String,  default: "" },
    instructions:  { type: String,  default: "" },
    freeDelivery:  { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.models.PaymentSettings ||
  mongoose.model<IPaymentSettings>("PaymentSettings", PaymentSettingsSchema);
