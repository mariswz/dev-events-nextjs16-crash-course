import mongoose, { Schema, Model, Document } from "mongoose";

/**
 * Event document interface (MongoDB shape)
 */
export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: "online" | "offline" | "hybrid";
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Generate URL-friendly slug from title
 */
const generateSlug = (title: string): string =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-");

const EventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    description: { type: String, required: true, trim: true },
    overview: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    venue: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    mode: {
      type: String,
      enum: ["online", "offline", "hybrid"],
      required: true,
    },
    audience: { type: String, required: true, trim: true },
    agenda: {
      type: [String],
      required: true,
      validate: [(val: string[]) => val.length > 0, "Agenda cannot be empty"],
    },
    organizer: { type: String, required: true, trim: true },
    tags: {
      type: [String],
      required: true,
      validate: [(val: string[]) => val.length > 0, "Tags cannot be empty"],
    },
  },
  { timestamps: true }
);

/**
 * Pre-save hook:
 * - Regenerates slug only if title changes
 * - Normalizes date to ISO format
 * - Normalizes time to HH:mm (24-hour)
 * - Validates required string fields are non-empty
 */
EventSchema.pre("save", function (next) {
  const event = this;

  if (event.isModified("title")) {
    event.slug = generateSlug(event.title);
  }

  // Normalize date to ISO format
  const parsedDate = new Date(event.date);
  if (isNaN(parsedDate.getTime())) {
    return next(new Error("Invalid date format"));
  }
  event.date = parsedDate.toISOString();

  // Normalize time to HH:mm
  const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;
  if (!timeRegex.test(event.time)) {
    return next(new Error("Time must be in HH:mm (24-hour) format"));
  }

  // Ensure required string fields are non-empty
  const requiredFields: Array<keyof IEvent> = [
    "title",
    "description",
    "overview",
    "image",
    "venue",
    "location",
    "audience",
    "organizer",
  ];

  for (const field of requiredFields) {
    if (!event[field] || (typeof event[field] === "string" && event[field].trim() === "")) {
      return next(new Error(`${field} is required`));
    }
  }

  next();
});

// Unique index on slug
EventSchema.index({ slug: 1 }, { unique: true });

export const Event: Model<IEvent> =
  mongoose.models.Event || mongoose.model<IEvent>("Event", EventSchema);