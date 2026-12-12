import mongoose, { Document, Schema } from 'mongoose';

export interface StatusDocument extends Document {
	author?: string;
	title?: string;
	content?: string;
}

const StatusSchema = new Schema<StatusDocument>({
	author: {
		type: String,
	},
	title: {
		type: String,
	},
	content: {
		type: String,
	},
});

const Status = mongoose.model<StatusDocument>('status', StatusSchema);

export default Status;
