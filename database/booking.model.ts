import { Schema, model, models, Document, Types } from 'mongoose';
import Event from './event.model';

// ---------------------------
// TypeScript interface for Booking document
// ---------------------------
export interface IBooking extends Document {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

// ---------------------------
// Booking Schema
// ---------------------------
const BookingSchema = new Schema<IBooking>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: 'Event',
      required: [true, 'Event ID is required'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      validate: {
        validator: function (email: string) {
          // RFC 5322 compliant email regex
          const emailRegex =
            /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
          return emailRegex.test(email);
        },
        message: 'Please provide a valid email address',
      },
    },
  },
  {
    timestamps: true, // auto-generate createdAt and updatedAt
  }
);

// ---------------------------
// Pre-save hook: validate that the referenced Event exists
// ---------------------------
BookingSchema.pre('save', async function (this: IBooking) {
  // Only validate if eventId is new or modified
  if (this.isModified('eventId') || this.isNew) {
    const eventExists = await Event.exists({ _id: this.eventId });
    if (!eventExists) {
      const error = new Error(
        `Event with ID ${this.eventId} does not exist`
      );
      error.name = 'ValidationError';
      throw error;
    }
  }
});

// ---------------------------
// Indexes for performance and uniqueness
// ---------------------------

// Index for querying bookings by event quickly
BookingSchema.index({ eventId: 1 });

// Compound index for event bookings sorted by creation date
BookingSchema.index({ eventId: 1, createdAt: -1 });

// Index for querying bookings by user email
BookingSchema.index({ email: 1 });

// Unique constraint: one booking per event per email
BookingSchema.index(
  { eventId: 1, email: 1 },
  { unique: true, name: 'uniq_event_email' }
);

// ---------------------------
// Export Booking model (prevent OverwriteModelError in Next.js hot reload)
// ---------------------------
const Booking = models.Booking || model<IBooking>('Booking', BookingSchema);
export default Booking;