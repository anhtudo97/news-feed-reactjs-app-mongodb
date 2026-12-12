export interface StatusItem {
	author: string;
	title: string;
	content: string;
}

export interface CommentItem {
	commnetAuthor: string;
	commentContent: string;
}

// `listComment<index>` keys are added dynamically for each status entry,
// alongside the fixed `statusAuthor` key.
export interface ListCommentsEntry {
	statusAuthor: string;
	[listCommentKey: string]: string | CommentItem[];
}
