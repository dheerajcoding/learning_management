import mongoose, { Document, Schema } from 'mongoose';

export interface ILesson extends Document {
  title: string;
  description: string;
  videoUrl: string;
  duration: number; // in seconds
  course: mongoose.Types.ObjectId;
  order: number;
  isPreview: boolean;
  materials: {
    name: string;
    url: string;
    type: 'pdf' | 'document' | 'image' | 'link';
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const lessonSchema = new Schema<ILesson>({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  videoUrl: {
    type: String,
    required: true,
  },
  duration: {
    type: Number,
    required: true,
  },
  course: {
    type: Schema.Types.ObjectId,
    ref: 'Course',
    required: true,
  },
  order: {
    type: Number,
    required: true,
  },
  isPreview: {
    type: Boolean,
    default: false,
  },
  materials: [{
    name: String,
    url: String,
    type: {
      type: String,
      enum: ['pdf', 'document', 'image', 'link'],
    },
  }],
}, {
  timestamps: true,
});

export default mongoose.models.Lesson || mongoose.model<ILesson>('Lesson', lessonSchema);