import mongoose, { Document, Schema } from 'mongoose';

export interface CommentEntry {
	commnetAuthor?: string;
	commentContent?: string;
}

export interface CommentsDocument extends Document {
	statusAuthor?: string;
	comment?: CommentEntry[];
}

const CommentsSchema = new Schema<CommentsDocument>({
	statusAuthor: {
		type: String,
	},
	comment: [
		{
			commnetAuthor: {
				type: String,
			},
			commentContent: {
				type: String,
			},
		},
	],
});

const Comments = mongoose.model<CommentsDocument>('comments', CommentsSchema);

export default Comments;
